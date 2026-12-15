import type { Preview } from '@storybook/nextjs-vite';
import '../src/app/globals.css';
import '../src/app/shop.css';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    nextjs: { appDirectory: true },
  },
};

export default preview;
