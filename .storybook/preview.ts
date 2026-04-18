import type { Preview } from '@storybook/nextjs-vite';
import '../src/app/globals.css';

type Theme = 'light' | 'dark';
type Locale = 'en-US' | 'ar';

type PreviewGlobalTypes = NonNullable<Preview['globalTypes']>;
type PreviewInitialGlobals = NonNullable<Preview['initialGlobals']>;
type PreviewDecorators = NonNullable<Preview['decorators']>;
type PreviewParameters = NonNullable<Preview['parameters']>;

const globalTypes: PreviewGlobalTypes = {
    theme: {
        description: 'Global theme for all stories',
        toolbar: {
            title: 'Theme',
            icon: 'mirror',
            items: ['light', 'dark'],
            dynamicTitle: true,
        },
    },
    locale: {
        description: 'Global locale for all stories',
        toolbar: {
            title: 'Locale',
            icon: 'globe',
            items: [
                { value: 'en-US', title: 'English (US)', right: 'LTR' },
                { value: 'ar', title: 'Arabic', right: 'RTL' },
            ],
            dynamicTitle: true,
        },
    },
};

const initialGlobals: PreviewInitialGlobals = {
    theme: 'light',
    locale: 'en-US',
};

const decorators: PreviewDecorators = [
    (Story, { globals }) => {
        const root = document.documentElement;
        const theme = (globals.theme as Theme) ?? 'light';
        const locale = (globals.locale as Locale) ?? 'en-US';

        root.dataset.theme = theme;
        root.lang = locale;
        root.dir = locale === 'ar' ? 'rtl' : 'ltr';
        return Story();
    },
];

const parameters: PreviewParameters = {
    nextjs: {
        appDirectory: true,
    },
    controls: {
        matchers: {
            color: /(background|color)$/i,
            date: /Date$/i,
        },
    },
    a11y: {
        test: 'error',
    },
};

const preview = {
    globalTypes,
    initialGlobals,
    decorators,
    parameters,
} satisfies Preview;

export default preview;
