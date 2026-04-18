import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Button } from './Button';
import styles from './Button.module.css';

const sizeOptions = ['small', 'default', 'full-width'] as const;

type ButtonMeta = Meta<typeof Button>;
type ButtonStory = StoryObj<ButtonMeta>;
type ButtonParameters = NonNullable<ButtonMeta['parameters']>;
type ButtonArgs = NonNullable<ButtonMeta['args']>;
type ButtonArgTypes = NonNullable<ButtonMeta['argTypes']>;
type ButtonDecorators = NonNullable<ButtonMeta['decorators']>;
type ButtonStoryParameters = NonNullable<ButtonStory['parameters']>;

const parameters: ButtonParameters = {
    layout: 'centered',
    controls: {
        expanded: true,
        sort: 'requiredFirst',
    },
    docs: {
        description: {
            component:
                'Reference button stories showcasing controls, decorators, custom rendering, async loaders, and interaction tests.',
        },
    },
};

const args: ButtonArgs = {
    label: 'Reference Button',
    primary: false,
    size: 'default',
    disabled: false,
    backgroundColor: '#ffffff',
    onClick: fn(),
};

const argTypes: ButtonArgTypes = {
    label: {
        control: 'text',
        description: 'Visible button label',
        table: {
            category: 'Content',
        },
    },
    primary: {
        control: 'boolean',
        description: 'Uses primary brand styling when true',
        table: {
            category: 'Appearance',
            defaultValue: { summary: 'false' },
        },
    },
    size: {
        control: 'inline-radio',
        options: sizeOptions,
        description: 'Button size variant',
        table: {
            category: 'Appearance',
            defaultValue: { summary: 'medium' },
        },
    },
    backgroundColor: {
        control: 'color',
        description: 'Optional background override',
        table: {
            category: 'Appearance',
        },
    },
    onClick: {
        control: false,
        description: 'Click event handler',
        table: {
            category: 'Events',
        },
    },
    disabled: {
        control: 'boolean',
        description: 'Disables interaction and applies disabled styling',
        table: {
            category: 'State',
            defaultValue: { summary: 'false' },
        },
    },
};

const decorators: ButtonDecorators = [
    (Story, context) => {
        if (context.parameters.rawCanvas) {
            return <Story />;
        }

        return (
            <Story />
        );
    },
];

const paddedLayoutParameters: ButtonStoryParameters = {
    layout: 'padded',
};

const hoverStateParameters: ButtonStoryParameters = {
    pseudo: {
        hover: true,
    },
};

const focusStateParameters: ButtonStoryParameters = {
    pseudo: {
        focusVisible: true,
    },
};

const meta = {
    title: 'Reference/Button',
    component: Button,
    tags: ['autodocs', 'alpha'],
    parameters,
    args,
    argTypes,
    decorators,
} satisfies ButtonMeta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const RawRender: Story = {
    parameters: {
        layout: 'fullscreen',
        rawCanvas: true,
    },
};

export const Primary: Story = {
    args: {
        primary: true,
        label: 'Primary Action',
    },
};

export const Secondary: Story = {
    args: {
        label: 'Secondary Action',
    },
};

export const CustomColor: Story = {
    args: {
        label: 'Custom Color',
        backgroundColor: '#fef08a',
    },
};

export const Hovered: Story = {
    args: {
        label: 'Hovered',
        primary: true,
    },
    parameters: hoverStateParameters,
};

export const Focused: Story = {
    args: {
        label: 'Focused',
        primary: true,
    },
    parameters: focusStateParameters,
};

export const Disabled: Story = {
    args: {
        label: 'Disabled',
        disabled: true,
    },
};

export const Small: Story = {
    args: {
        size: 'small',
        label: 'Small Button',
    },
};

export const FullWidth: Story = {
    args: {
        size: 'full-width',
        label: 'Full-Width Button',
    },
};

export const SizeComparison: Story = {
    parameters: paddedLayoutParameters,
    render: (renderArgs) => (
        <div className={styles.comparisonRow}>
            {sizeOptions.map((size) => (
                <Button
                    key={size}
                    {...renderArgs}
                    size={size}
                    label={`${size.slice(0, 1).toUpperCase()}${size.slice(1)}`}
                />
            ))}
        </div>
    ),
};

export const VariantsComparison: Story = {
    parameters: paddedLayoutParameters,
    render: (renderArgs) => (
        <div className={styles.comparisonRow}>
            <Button {...renderArgs} primary label="Primary" />
            <Button {...renderArgs} primary={false} label="Secondary" />
        </div>
    ),
};

export const AsyncLabelFromLoader: Story = {
    loaders: [
        async () => {
            await new Promise((resolve) => {
                setTimeout(resolve, 100);
            });

            return {
                loadedLabel: 'Loaded From Story Loader',
            };
        },
    ],
    render: (renderArgs, { loaded }) => <Button {...renderArgs} label={loaded.loadedLabel as string} />,
};

export const ClickInteraction: Story = {
    args: {
        label: 'Click Me',
    },
    play: async ({ args: playArgs, canvasElement, step }) => {
        const canvas = within(canvasElement);
        const button = canvas.getByRole('button', { name: /click me/i });

        await step('Click button', async () => {
            await userEvent.click(button);
        });

        await step('Assert click event was called', async () => {
            await expect(playArgs.onClick).toHaveBeenCalledTimes(1);
        });
    },
};

export const KeyboardInteraction: Story = {
    args: {
        label: 'Keyboard Submit',
    },
    play: async ({ args: playArgs, canvasElement, step }) => {
        const canvas = within(canvasElement);
        const button = canvas.getByRole('button', { name: /keyboard submit/i });

        await step('Focus button with keyboard tab', async () => {
            await userEvent.tab();
            await expect(button).toHaveFocus();
        });

        await step('Submit with Enter key', async () => {
            await userEvent.keyboard('{Enter}');
            await expect(playArgs.onClick).toHaveBeenCalledTimes(1);
        });
    },
};
