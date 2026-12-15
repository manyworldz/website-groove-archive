import { useState, type CSSProperties, type ReactNode } from 'react';
import { fn } from 'storybook/test';
import type { CountdownMode } from '@/lib/cabraCountdown';
import { WordmarkHeader } from './Header';
import { DeckButtons } from './home/DeckButtons';
import { MixPanel } from './home/MixPicker';
import { FilterToggle, SetFilterControls } from './SetFilterControls';
import { defaultFilters } from '@/lib/setFilters';
import type { Mix } from '@/lib/mixOrder';
import { GenreTooltip } from './GenreTooltip';
import { IconButton, Pill, Switch } from './ui';
import { SCIcon, YouTubeIcon } from './icons';
import { ScrollTopButton } from './ScrollTopFab';
import { CompactToggle, MinimizeButton, OpenPlayerButton, PlayPauseButton } from './player/PlayerButtons';
import { PageAction, ResultButtons } from './CommandBar';
import { SuggestButtons } from '@/app/(site)/suggest/SuggestPageClient';
import { DownloadHeatmapButton, GalleryLink, UploadCsv } from './heatmaps/HeatmapPrimitives';
import { StageArrows } from './heatmaps/MobileHeatmap';
import { LineupExport } from './heatmaps/LineupRenderer';
import { HeatmapTile } from './heatmaps/HeatmapTile';
import theme from './heatmaps/HeatmapTheme.module.css';
import { RecoveryButtons } from './DataUnavailableState';
import { CountdownButtons } from './cabra/CabraCountdown';
import { navButtonClass, activePlatformButtonClass } from './record-bin/buttonStyles';
import { Sleeve } from './Sleeve';
import { sleeveFor } from '@/lib/sleeves';
import './ButtonGallery.css';

const action = fn().mockName('Preview action');
const examples = ['Batu', 'Folamour'];

function Group({ title, children, light = false }: { title: string; children: ReactNode; light?: boolean }) {
  return <section>
    <h2>{title}</h2>
    <div className={'samples ' + (light ? 'light ' + theme.surface : '')}>{children}</div>
  </section>;
}

export type ArchiveProps = {
  cream?: string;
  signal?: string;
  night?: string;
  ink?: string;
  canShuffle: boolean;
  onSearch: () => void;
  onPlay: () => void;
  onShuffle: () => void;
};

export function ButtonGallery({ cream, night, ink, signal, canShuffle, onPlay, onShuffle, onSearch }: ArchiveProps) {
  const [mix, setMix] = useState<Mix | null>({ mood: 'Bright', intensity: 'Steady' });
  const [filters, setFilters] = useState({ ...defaultFilters, genre: 'House' });
  const [expanded, setExpanded] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [checked, setChecked] = useState(true);
  const [stage, setStage] = useState(1);
  const [selected, setSelected] = useState(0);
  const [mode, setMode] = useState<CountdownMode>('days');
  const toggle = () => setPlaying(!playing);
  const palette = { '--archive-cream': cream, '--archive-signal': signal, '--archive-night': night, '--archive-ink': ink };

  return <div className="site-frame button-gallery" style={palette as CSSProperties}
    onClickCapture={event => {
      if ((event.target as Element).closest('a, .archive-upload')) {
        event.preventDefault();
        event.stopPropagation();
        action();
      }
    }}>
    <div className="observatory">
      <WordmarkHeader onSearch={onSearch} />
      <main>
        <Group title="Playback">
          <div className="flight-deck">
            <DeckButtons mix={mix} canShuffle={canShuffle} onPlay={onPlay} onShuffle={onShuffle} onMix={setMix} />
          </div>
          <CompactToggle playing={playing} toggle={toggle} />
          <PlayPauseButton playing={!playing} toggle={toggle} />
          <OpenPlayerButton onClick={action} />
          <MinimizeButton onClick={action} />
        </Group>
        <Group title="List and discovery">
          <IconButton title="Play on SoundCloud" variant="inverted" onClick={onPlay}><SCIcon /></IconButton>
          <IconButton title="Play on YouTube" variant="inverted" onClick={onPlay}><YouTubeIcon /></IconButton>
          <ScrollTopButton />
          <GenreTooltip label="House" description="House music" />
          <FilterToggle expanded={expanded} activeFilters={Object.values(filters).filter(v => v !== 'All').length} onClick={() => setExpanded(!expanded)} />
        </Group>
        <div id="home-filters" hidden={!expanded}>
          <SetFilterControls compact value={filters} onChange={setFilters} genres={['All','House','Techno']} count={filters.genre === 'All' ? 12 : 6} />
        </div>
        <Group title="Search">
          <div><PageAction label="The list" onClick={action} /></div>
          <ResultButtons onQueue={action} onCopy={action} onOpen={action} />
          <ResultButtons />
        </Group>
        <Group title="Suggest">
          <SuggestButtons mailtoHref="#" gmailHref="#" />
        </Group>
        <Group title="Heatmaps">
          <div className={theme.surface + ' light samples'}>
            <UploadCsv onChange={action} />
            <DownloadHeatmapButton onClick={action} />
            <DownloadHeatmapButton onClick={action} busy />
            <StageArrows count={3} activeIndex={stage} moveStage={step => setStage(stage + step)} />
          </div>
          <GalleryLink />
          <GalleryLink recovery />
          <LineupExport onExportPng={action} />
          <LineupExport onExportPng={action} isExportingPng />
        </Group>
        <Group title="Mixer and covers">
          <div className="mix-dialog"><MixPanel value={mix} choose={setMix} close={() => setMix(null)} /></div>
          <div className="shelf-prints">
            {examples.map((set, i) => <button key={set} aria-label={set} aria-current={selected === i} onClick={() => setSelected(i)}>
              <Sleeve print={sleeveFor({set})} />
            </button>)}
            <HeatmapTile title="Festival" date="2026" />
            <HeatmapTile title="Custom" date="" isCustom />
          </div>
        </Group>
        <Group title="Offline" light><RecoveryButtons onRefresh={action} /></Group>
        <Group title="Shared controls" light>
          <IconButton title="SoundCloud" onClick={action}><SCIcon /></IconButton>
          <Pill active={checked} onClick={() => setChecked(!checked)}>House</Pill>
          <Pill active={!checked} onClick={() => setChecked(!checked)}>Techno</Pill>
          <Switch checked={checked} onChange={() => setChecked(!checked)} />
        </Group>
        <Group title="Labs · Record bin" light>
          <button className={navButtonClass} aria-label="Previous record" onClick={action}>←</button>
          <button className={navButtonClass} aria-label="Next record" onClick={action}>→</button>
          <button className={activePlatformButtonClass} aria-label="SoundCloud" onClick={action}><SCIcon /></button>
          <button className={activePlatformButtonClass} aria-label="YouTube" disabled><YouTubeIcon /></button>
        </Group>
        <Group title="Cabra · Countdown">
          <CountdownButtons mode={mode} handleModeChange={setMode} summaryRows={[
            { id: 'days', label: 'Days', value: '2' }, { id: 'hours', label: 'Hours', value: '48' },
            { id: 'minutes', label: 'Minutes', value: '2,880' }, { id: 'seconds', label: 'Seconds', value: '172,800' },
          ]} />
        </Group>
      </main>
    </div>
  </div>;
}
