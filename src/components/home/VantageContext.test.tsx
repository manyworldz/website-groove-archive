import { useContext } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { defaultFilters } from '@/lib/setFilters';
import { VantageContext, VantageProvider, useMixPreference } from './VantageContext';

function ReadState({ seed }: { seed?: string }) {
  const state = useContext(VantageContext);
  const mix = useMixPreference();
  expect(mix).toBeNull();
  if (seed) {
    expect(state).toMatchObject({ shuffleSeed: seed, filters: defaultFilters, index: 0, expanded: false });
  } else {
    expect(state).toBeNull();
  }
  return null;
}

test('each site render starts with its supplied deck and no mix or filters', () => {
  for (const shuffleSeed of ['first', 'second']) {
    renderToStaticMarkup(
      <VantageProvider shuffleSeed={shuffleSeed}><ReadState seed={shuffleSeed} /></VantageProvider>
    );
  }
});

test('list views outside the site layout have no mix preference', () => {
  renderToStaticMarkup(<ReadState />);
});
