import type { Preview } from '@storybook/nextjs-vite';
import '../src/app/globals.css';

type Theme = 'light' | 'dark';
type Locale = 'en-US' | 'ar';
type Motion = 'full' | 'reduced';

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
    motion: {
        description: 'Global motion preference for all stories',
        toolbar: {
            title: 'Motion',
            icon: 'time',
            items: [
                { value: 'full', title: 'Full motion', right: 'Default' },
                { value: 'reduced', title: 'Reduced motion', right: 'A11y' },
            ],
            dynamicTitle: true,
        },
    },
};

const initialGlobals: PreviewInitialGlobals = {
    theme: 'light',
    locale: 'en-US',
    motion: 'full',
};

const decorators: PreviewDecorators = [
    (Story, { globals }) => {
        const root = document.documentElement;
        const theme = (globals.theme as Theme) ?? 'light';
        const locale = (globals.locale as Locale) ?? 'en-US';
        const motion = (globals.motion as Motion) ?? 'full';

        root.dataset.theme = theme;
        root.lang = locale;
        root.dir = locale === 'ar' ? 'rtl' : 'ltr';
        root.dataset.motion = motion;
        return Story();
    },
];

const parameters: PreviewParameters = {
    options: {
        storySort: {
            order: [
                'Introduction',
                'Foundations',
                'Atoms',
                'Molecules',
                'Organisms',
                'Templates',
                'Pages',
                'Experimental'
            ]
        }
    },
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
