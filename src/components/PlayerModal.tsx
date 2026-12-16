'use client';
import { PlayPauseButton, MinimizeButton } from './player/PlayerButtons';
import Timeline from './player/Timeline';
import { Sleeve } from '@/components/Sleeve';
import { sleeveFor } from '@/lib/sleeves';
import { useCallback, useEffect, useRef } from 'react';
import { usePlayer, usePlayerActions } from "@/context/PlayerProvider";
import { ytid } from "@/lib/utils";
import { sanitizeProviderMediaUrl } from "@/lib/sanitize";

// Minimal typings for the YouTube IFrame API and SoundCloud Widget API
type YTOnStateChangeEvent = { data?: number };
type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime?: () => number;
  getDuration?: () => number;
  loadVideoById: (id: string) => void;
  destroy?: () => void;
};
type YTPlayerConfig = {
  videoId: string;
  playerVars?: Record<string, unknown>;
  events?: {
    onReady?: () => void;
    onStateChange?: (e: YTOnStateChangeEvent) => void;
  };
};
type SCWidget = {
  play: () => void;
  pause: () => void;
  seekTo: (ms: number) => void;
  load: (url: string, options?: Record<string, unknown>) => void;
  bind: (event: string, listener: (e?: unknown) => void) => void;
  unbind: (event: string, listener: (e?: unknown) => void) => void;
  getDuration: (cb: (ms: number) => void) => void;
};

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, config: YTPlayerConfig) => YTPlayer };
    SC?: { Widget: ((iframe: HTMLIFrameElement) => SCWidget) & { Events: { PLAY: string; PAUSE: string; PLAY_PROGRESS: string } } };
  }
}

// --- Lightweight script loader that waits until `check()` is true
function loadScriptOnce(src:string, check:()=>boolean):Promise<void>{
  if (typeof window === 'undefined') return Promise.resolve();
  if (check()) return Promise.resolve();
  return new Promise((resolve, reject)=>{
    const tryResolve=()=>{ if(check()){ resolve(); return true; } return false; };
    if (tryResolve()) return;
    const existing=[...document.getElementsByTagName('script')].some(s=>s.src===src);
    const startPolling=()=>{
      const t=setInterval(()=>{ if(check()){ clearInterval(t); resolve(); } },50);
    };
    if(existing){ startPolling(); return; }
    const s=document.createElement('script'); s.src=src; s.async=true;
    s.onload=()=>startPolling();
    s.onerror=()=>reject(new Error('Script load failed: '+src));
    document.head.appendChild(s);
  });
}

// --- YouTube Embed with IFrame API
function YouTubeEmbed({ url }: { url: string }){
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer|null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval>|undefined>(undefined);
  const { registerController, setProgressAbs, setPlayingState } = usePlayerActions();
  const id = ytid(url) || '';
  const idRef = useRef(id);
  useEffect(() => { idRef.current = id; }, [id]);

  const attachController = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    registerController({
      play: () => player.playVideo(),
      pause: () => player.pauseVideo(),
      seek: (seconds: number) => player.seekTo(seconds, true),
    });
  }, [registerController]);

  useEffect(() => {
    let alive = true;
    const init = async () => {
      await loadScriptOnce('https://www.youtube.com/iframe_api', () => typeof window !== 'undefined' && !!window.YT?.Player);
      if (!alive || !containerRef.current) return;
      const YT = window.YT!;
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      await new Promise(requestAnimationFrame);
      if (!alive || !containerRef.current) return;
      playerRef.current = new YT.Player(containerRef.current.appendChild(document.createElement('div')), {
        videoId: idRef.current,
        playerVars: { autoplay: 1, controls: 0, disablekb: 1, rel: 0, modestbranding: 1, origin },
        events: {
          onReady: () => {
            // Bridge controls once
            attachController();
            // Keep iframe out of tab order
            try { const i = containerRef.current?.querySelector('iframe') as HTMLIFrameElement|null; if(i) i.tabIndex = -1; } catch {}
            // Start polling once
            if (!pollRef.current) {
              pollRef.current = setInterval(() => {
                try{
                  const cur = playerRef.current?.getCurrentTime?.() || 0;
                  const dur = playerRef.current?.getDuration?.() || 0;
                  if (dur > 0) setProgressAbs(cur, dur);
                }catch{}
              }, 250);
            }
          },
          onStateChange: (e: YTOnStateChangeEvent) => {
            const st = e?.data; // -1,0,1,2,3,5
            if (st === 1) setPlayingState(true); // playing
            else if (st === 2 || st === 0) setPlayingState(false); // paused or ended
          }
        }
      });
    };
    init();
    return () => {
      alive = false;
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = undefined; }
      try { registerController(null); playerRef.current?.destroy?.(); } catch {}
    };
  }, [attachController, registerController, setProgressAbs, setPlayingState]);

  useEffect(() => {
    const p = playerRef.current;
    if (p && id) {
      try { p.loadVideoById(id); p.playVideo(); } catch {}
    }
  }, [id]);

  useEffect(() => {
    attachController();
  }, [attachController, id]);

  return <div ref={containerRef} className="h-full w-full" />;
}

// --- SoundCloud Embed with Widget API
function SoundCloudEmbed({ url }: { url: string }){
  // Use a container div and imperatively create the iframe inside it.
  // This avoids React owning the exact iframe node that SC may replace,
  // preventing removeChild errors during unmount.
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeElRef = useRef<HTMLIFrameElement|null>(null);
  const widgetRef = useRef<SCWidget|null>(null);
  const durationMsRef = useRef<number>(0);
  const lastPosMsRef = useRef<number>(0);
  const durationPollRef = useRef<ReturnType<typeof setInterval>|undefined>(undefined);
  const { registerController, setProgressAbs, setPlayingState } = usePlayerActions();
  const urlRef = useRef(url);
  useEffect(() => { urlRef.current = url; }, [url]);

  const onPlay = useCallback(() => setPlayingState(true), [setPlayingState]);
  const onPause = useCallback(() => setPlayingState(false), [setPlayingState]);
  const onProgress = useCallback((e?: unknown) => {
    const curMs = (e as { currentPosition?: number } | undefined)?.currentPosition || 0;
    lastPosMsRef.current = curMs;
    const totalMs = durationMsRef.current;
    if (totalMs > 0) setProgressAbs(curMs / 1000, totalMs / 1000);
  }, [setProgressAbs]);

  // Poll duration until available
  const startDurationPoll = useCallback(() => {
    const w = widgetRef.current;
    if (!w) return;
    if (durationPollRef.current) { clearInterval(durationPollRef.current); durationPollRef.current = undefined; }
    durationMsRef.current = 0;
    durationPollRef.current = setInterval(() => {
      try {
        w.getDuration((ms: number) => {
          if (ms && ms > 0) {
            durationMsRef.current = ms;
            // Update once immediately with last known position
            const cur = lastPosMsRef.current || 0;
            setProgressAbs(cur / 1000, ms / 1000);
            clearInterval(durationPollRef.current);
            durationPollRef.current = undefined;
          }
        });
      } catch {}
    }, 250);
  }, [setProgressAbs]);

  const attachController = useCallback(() => {
    const widget = widgetRef.current;
    if (!widget) return;
    registerController({
      play: () => widget.play(),
      pause: () => widget.pause(),
      seek: (seconds: number) => widget.seekTo(seconds * 1000),
    });
  }, [registerController]);

  // Initialize once
  useEffect(() => {
    let alive = true;
    const containerNode = containerRef.current;
    const init = async () => {
      await loadScriptOnce('https://w.soundcloud.com/player/api.js', () => typeof window !== 'undefined' && !!window.SC?.Widget);
      if (!alive || !containerNode) return;
      // Create iframe dynamically so React doesn't track it
      const iframe = document.createElement('iframe');
      iframe.title = 'SoundCloud player';
      iframe.className = 'w-full h-full';
      iframe.setAttribute('allow', 'autoplay; encrypted-media');
      iframe.tabIndex = -1;
      // Minimal base src so the widget can attach
      iframe.src = `https://w.soundcloud.com/player/?url=`;
      try { containerNode.appendChild(iframe); } catch {}
      iframeElRef.current = iframe;
      const SC = window.SC!;
      const widget = SC.Widget(iframe);
      widgetRef.current = widget;
      // Controller once
      attachController();
      // Bind events once
      widget.bind(SC.Widget.Events.PLAY, onPlay);
      widget.bind(SC.Widget.Events.PAUSE, onPause);
      widget.bind(SC.Widget.Events.PLAY_PROGRESS, onProgress);
      // Load initial URL
      try {
        widget.load(urlRef.current, { auto_play: true, hide_related: true, show_comments: false, show_user: false, show_reposts: false, visual: true });
        // Nudge playback explicitly in addition to auto_play for reliability
        try { widget.play(); } catch {}
        // Begin polling duration until it becomes available
        startDurationPoll();
        attachController();
      } catch {}
    };
    init();
    return () => {
      alive = false;
      const w = widgetRef.current;
      try {
        const SC = window.SC!;
        if (w && SC?.Widget?.Events) {
          w.unbind(SC.Widget.Events.PLAY, onPlay);
          w.unbind(SC.Widget.Events.PAUSE, onPause);
          w.unbind(SC.Widget.Events.PLAY_PROGRESS, onProgress);
        }
        if (durationPollRef.current) { clearInterval(durationPollRef.current); durationPollRef.current = undefined; }
        registerController(null);
        // A subsequent mount can already have its own iframe in this container.
        const iframe = iframeElRef.current;
        setTimeout(() => iframe?.remove(), 0);
        iframeElRef.current = null;
      } catch {}
    };
  }, [attachController, onPause, onPlay, onProgress, registerController, startDurationPoll]);

  // Load new track on URL change
  useEffect(() => {
    const w = widgetRef.current;
    if (w && url) {
      try {
        // Reset known duration and start polling again
        durationMsRef.current = 0;
        lastPosMsRef.current = 0;
        w.load(url, { auto_play: true, hide_related: true, show_comments: false, show_user: false, show_reposts: false, visual: true });
        // Explicitly request play after load to avoid stuck states
        try { w.play(); } catch {}
        startDurationPoll();
        attachController();
      } catch {}
    }
  }, [url, attachController, startDurationPoll]);

  return <div ref={containerRef} className="w-full h-full" />;
}

export default function PlayerModal() {
  const { current, open, setOpen, playing, toggle } = usePlayer();
  const dialog = useRef<HTMLDialogElement>(null);

  // Closing the native dialog keeps the provider mounted for the mini player.
  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  if (!current) return null;
  const { row, provider } = current;
  const href = sanitizeProviderMediaUrl(row, provider);
  const source = provider === 'youtube' ? 'YouTube' : 'SoundCloud';
  const cover = <div className="player-cover"><Sleeve print={sleeveFor(row)} genre={row.classification} /></div>;

  return (
    <dialog ref={dialog} className="player-dialog" data-provider={provider} aria-label="Player"
      onCancel={() => setOpen(false)}
      onClick={event => { if (event.target === event.currentTarget) setOpen(false); }}
      onKeyDown={event => {
        if (event.code === 'Space' && !(event.target as HTMLElement).closest('button,input,a')) {
          event.preventDefault();
          if (!event.repeat) toggle();
        }
      }}>
      <div>
        <div className="player-heading">
          {provider === 'youtube' && cover}
          <div className="min-w-0 flex-1">
            {href && <a href={href} target="_blank" rel="noopener noreferrer" title={'Open on ' + source}>
              {source}
              <svg width="12" height="12" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden>
                <path d="M3 13 13 3M4 3h9v9"/>
              </svg>
            </a>}
            <h2 title={row.set}>{row.set}</h2>
          </div>
          <MinimizeButton onClick={() => setOpen(false)} />
        </div>
        {provider === 'youtube' ? (
          <div className="player-media"><YouTubeEmbed url={row.youtube!} /></div>
        ) : (
          <>
            {cover}
            <div className="sr-only" inert><SoundCloudEmbed url={row.soundcloud!} /></div>
          </>
        )}
        <div className="player-controls">
          <PlayPauseButton playing={playing} toggle={toggle} />
          <Timeline />
        </div>
      </div>
    </dialog>
  );
}
