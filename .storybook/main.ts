import type { StorybookConfig } from '@storybook/nextjs-vite';

type MainStories = StorybookConfig['stories'];
type MainAddons = NonNullable<StorybookConfig['addons']>;
type MainFramework = NonNullable<StorybookConfig['framework']>;
type MainStaticDirs = NonNullable<StorybookConfig['staticDirs']>;
type MainTypescript = NonNullable<StorybookConfig['typescript']>;

const stories: MainStories = [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)',
];

const addons: MainAddons = [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    'storybook-addon-pseudo-states',
    'storybook-addon-tag-badges',
];

const framework: MainFramework = '@storybook/nextjs-vite';

const staticDirs: MainStaticDirs = ['../public'];

const typescript: MainTypescript = {
    check: true,
    reactDocgen: 'react-docgen-typescript'
};

const config = {
    stories,
    addons,
    framework,
    staticDirs,
    typescript,
} satisfies StorybookConfig;

export default config;
