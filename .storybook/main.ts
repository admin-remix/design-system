import type { StorybookConfig } from '@storybook/react-vite';
import react from '@vitejs/plugin-react';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  async viteFinal(viteConfig) {
    viteConfig.plugins = viteConfig.plugins ?? [];
    const hasReact = viteConfig.plugins.some(
      (plugin) =>
        plugin &&
        typeof plugin === 'object' &&
        'name' in plugin &&
        typeof plugin.name === 'string' &&
        plugin.name.startsWith('vite:react'),
    );
    if (!hasReact) {
      viteConfig.plugins.push(react());
    }
    return viteConfig;
  },
};

export default config;
