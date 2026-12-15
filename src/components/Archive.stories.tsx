import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { useState, type CSSProperties } from 'react';
import { WordmarkHeader } from './Header';
import { FlightDeck } from './home/DeckButtons';
import { ButtonGallery, type ArchiveProps } from './ButtonGallery';
import type { Mix } from '@/lib/mixOrder';

function Archive({ cream, signal, night, ink, canShuffle, onSearch, onPlay, onShuffle }: ArchiveProps) {
  const [mix, setMix] = useState<Mix | null>(null);
  const { mood, intensity } = mix ?? { mood: 'Bright', intensity: 'Steady' };
  const palette = { '--archive-cream': cream, '--archive-signal': signal, '--archive-night': night, '--archive-ink': ink };
  return (
    <div className="site-frame">
      <div className="observatory" style={{ ...palette, minHeight: '100svh' } as CSSProperties}>
        <WordmarkHeader onSearch={onSearch} />
        <main className="shop-width" style={{ paddingBlock: '6vh', display: 'grid', gap: 32 }}>
          <div className="flight-deck">
            <FlightDeck setName="Preview" mood={mood} intensity={intensity}
              mix={mix} onMix={setMix} canShuffle={canShuffle} onPlay={onPlay} onShuffle={onShuffle} />
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            {Object.keys(palette).map(token => (
              <div key={token}>
                <div style={{ background: 'var(' + token + ')', width: 88, height: 48, borderRadius: 8, border: '1px solid var(--line)' }} />
                <code>{token}</code>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

const defaults = getComputedStyle(document.documentElement);
const colour = (name: string) => defaults.getPropertyValue('--archive-' + name).trim();

const meta = {
  title: 'Archive/Controls',
  component: Archive,
  parameters: { controls: { exclude: /^on[A-Z]/ } },
  argTypes: {
    cream: { control: 'color' },
    signal: { control: 'color' },
    night: { control: 'color' },
    ink: { control: 'color' },
  },
  args: {
    cream: colour('cream'), signal: colour('signal'), night: colour('night'), ink: colour('ink'),
    canShuffle: true, onPlay: fn(), onShuffle: fn(), onSearch: fn(),
  },
} satisfies Meta<typeof Archive>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Vantage: Story = {};
export const Artists: Story = { parameters: { nextjs: { navigation: { pathname: '/artists' } } } };
export const ShuffleDisabled: Story = { args: { canShuffle: false } };

export const AllButtons: Story = {
  name: 'All buttons',
  render: args => <ButtonGallery {...args} />,
};
