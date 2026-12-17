import type { Preview } from '@storybook/react-vite';
import '../styles/react.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Harbor color theme',
      defaultValue: 'light',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    layout: 'padded',
    a11y: {
      test: 'todo',
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as 'light' | 'dark' | undefined) ?? 'light';
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('data-surface', 'app');
        document.body.style.background = 'var(--ar-bg-app)';
        document.body.style.color = 'var(--ar-fg)';
      }
      return (
        <div
          data-theme={theme}
          data-surface="app"
          style={{
            background: 'var(--ar-bg-app)',
            color: 'var(--ar-fg)',
            fontFamily: 'var(--ar-font-sans)',
            minHeight: '100%',
            padding: context.parameters.layout === 'fullscreen' ? 0 : '1.25rem',
          }}
        >
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
