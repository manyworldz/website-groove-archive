import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { useState, type CSSProperties } from 'react';
import { defaultFilters } from '@/lib/setFilters';
import type { Mix } from '@/lib/mixOrder';
import { DeckButtons, FlightDeck } from './home/DeckButtons';
import { FilterToggle, SetFilterControls } from './SetFilterControls';
import './Aurora.css';

const colours = {
  play: '#66ffd2', hover: '#c4a4ff', pressed: '#73cfff',
  selected: '#87f5dd', focus: '#fff2a8', surface: '#14283b',
};
const presets = { Prism: colours.hover, Glacier: '#87eaff', Flare: '#ffad91' };
const defaults = getComputedStyle(document.documentElement);
const colour = (name: string) => defaults.getPropertyValue('--archive-' + name).trim();
const phosphor = {
  play: colour('play'), hover: colour('hover'), pressed: colour('pressed'),
  selected: colour('signal'), focus: colour('focus'), surface: colour('surface'),
};
const consoleHovers = { Phosphor: phosphor.hover, Ice: '#8ceaff', 'Sea glass': '#73ffc4' };
const actions = { onPlay: fn(), onShuffle: fn() };

function Aurora({ sky, canShuffle, afterglow, ...palette }: typeof colours & {
  sky: boolean; canShuffle: boolean; afterglow: boolean;
}) {
  const [mix, setMix] = useState<Mix | null>(null);
  const [filters, setFilters] = useState(defaultFilters);
  const [expanded, setExpanded] = useState(true);
  const style = Object.fromEntries(Object.entries(palette).map(([key, value]) => ['--archive-' + (key === 'selected' ? 'signal' : key), value]));
  const deck = { ...actions, mix, onMix: setMix, canShuffle };
  return <div className="site-frame">
    <main className="observatory aurora" data-sky={sky} style={style as CSSProperties}>
      <div className="aurora-live">
        <div className="flight-deck">
          <FlightDeck {...deck} setName="Aurora" mood={mix?.mood ?? 'Neutral'} intensity={mix?.intensity ?? 'Steady'} />
        </div>
        <div>
          <FilterToggle expanded={expanded} activeFilters={Object.values(filters).filter(v => v !== 'All').length}
            onClick={() => setExpanded(!expanded)} />
          <div id="home-filters" hidden={!expanded}>
            <SetFilterControls compact value={filters} onChange={setFilters} genres={['All', 'House', 'Techno']} count={12} />
          </div>
        </div>
      </div>
      <h2>Hover</h2>
      <div className="aurora-samples">
        {Object.entries(afterglow ? consoleHovers : presets).map(([name, hover]) =>
          <div key={name} style={{ '--archive-hover': hover } as CSSProperties}>
            <h3>{name}</h3>
            <div className="flight-deck" data-state="hover" inert>
              <DeckButtons {...deck} canShuffle />
            </div>
          </div>)}
      </div>
      <h2>Button states</h2>
      <div className="aurora-samples">
        {['Default', 'Hover', 'Pressed', 'Selected', 'Focus', 'Disabled'].map(state =>
          <div key={state}>
            <h3>{state}</h3>
            <div className="flight-deck" data-state={state.toLowerCase()} inert>
              <DeckButtons {...deck} canShuffle={state !== 'Disabled'} mix={state === 'Selected' ? { mood: 'Bright', intensity: 'Steady' } : null} />
              <button className="mix-all" aria-pressed={state === 'Selected'} disabled={state === 'Disabled'}>All</button>
            </div>
          </div>)}
      </div>
    </main>
  </div>;
}

const meta = {
  title: 'Archive/Aurora',
  component: Aurora,
  args: { ...colours, sky: true, canShuffle: true, afterglow: false },
  argTypes: Object.fromEntries(Object.keys(colours).map(key => [key, { control: 'color' }])),
} satisfies Meta<typeof Aurora>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Afterglow: Story = { args: { ...phosphor, afterglow: true } };
export const Prism: Story = {};
export const Glacier: Story = { args: { hover: presets.Glacier } };
export const Flare: Story = { args: { hover: presets.Flare } };
