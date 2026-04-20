import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import styles from './Input.module.css';
import { Input } from './Input';

const sizeOptions = ['small', 'default'] as const;
const stateOptions = ['default', 'success', 'error'] as const;

type InputMeta = Meta<typeof Input>;
type InputStory = StoryObj<InputMeta>;
type InputParameters = NonNullable<InputMeta['parameters']>;
type InputArgs = NonNullable<InputMeta['args']>;
type InputArgTypes = NonNullable<InputMeta['argTypes']>;
type InputStoryParameters = NonNullable<InputStory['parameters']>;

const parameters: InputParameters = {
    layout: 'centered',
    controls: {
        expanded: true,
        sort: 'requiredFirst',
    },
    docs: {
        description: {
            component:
                'Atomic text input only. For label, helper text, and validation messaging composition, use the InputField molecule.',
        },
    },
};

const args: InputArgs = {
    'aria-label': 'Email',
    placeholder: 'name@company.com',
    state: 'default',
    size: 'default',
    fullWidth: false,
    required: false,
    disabled: false,
    readOnly: false,
    defaultValue: '',
    onChange: fn(),
    onValueChange: fn(),
};

const argTypes: InputArgTypes = {
    state: {
        control: 'inline-radio',
        options: stateOptions,
        description: 'Validation style state',
        table: {
            category: 'Appearance',
            defaultValue: { summary: 'default' },
        },
    },
    size: {
        control: 'inline-radio',
        options: sizeOptions,
        description: 'Visual size variant',
        table: {
            category: 'Appearance',
            defaultValue: { summary: 'default' },
        },
    },
    fullWidth: {
        control: 'boolean',
        description: 'Stretches input to the available width',
        table: {
            category: 'Layout',
            defaultValue: { summary: 'false' },
        },
    },
    placeholder: {
        control: 'text',
        description: 'Placeholder copy',
        table: {
            category: 'Content',
        },
    },
    defaultValue: {
        control: 'text',
        description: 'Initial uncontrolled value',
        table: {
            category: 'State',
        },
    },
    required: {
        control: 'boolean',
        description: 'Native required state',
        table: {
            category: 'State',
            defaultValue: { summary: 'false' },
        },
    },
    disabled: {
        control: 'boolean',
        description: 'Disables interaction',
        table: {
            category: 'State',
            defaultValue: { summary: 'false' },
        },
    },
    readOnly: {
        control: 'boolean',
        description: 'Read-only interaction mode',
        table: {
            category: 'State',
            defaultValue: { summary: 'false' },
        },
    },
    onChange: {
        control: false,
        description: 'Native change handler',
        table: {
            category: 'Events',
        },
    },
    onValueChange: {
        control: false,
        description: 'Value callback (value, event)',
        table: {
            category: 'Events',
        },
    },
};

const paddedLayoutParameters: InputStoryParameters = {
    layout: 'padded',
};

const meta = {
    // id: 'atoms-input',
    title: 'Atoms/Input',
    component: Input,
    tags: ['autodocs', 'code-only'],
    parameters,
    args,
    argTypes,
} satisfies InputMeta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    parameters: {
        docs: {
            description: {
                story:
                    'Interactive baseline for the Input atom. Use this to validate primitive behavior only; label and helper/error messaging belong to InputField.',
            },
        },
    },
};

export const WithValue: Story = {
    args: {
        defaultValue: 'engineer@acme.dev',
    },
    parameters: {
        docs: {
            description: {
                story: 'Demonstrates uncontrolled usage with `defaultValue` prefilled.',
            },
        },
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        defaultValue: 'locked@acme.dev',
    },
    parameters: {
        docs: {
            description: {
                story: 'Disabled inputs are non-interactive, visually muted, and excluded from user edits.',
            },
        },
    },
};

export const ReadOnly: Story = {
    args: {
        readOnly: true,
        defaultValue: 'readonly@acme.dev',
    },
    parameters: {
        docs: {
            description: {
                story: 'Read-only preserves focus and form semantics but blocks value edits.',
            },
        },
    },
};

export const Invalid: Story = {
    args: {
        state: 'error',
        defaultValue: 'wrong@',
    },
    parameters: {
        docs: {
            description: {
                story:
                    'Error visual treatment on the atom only. Error copy and field-level messaging are provided by InputField.',
            },
        },
    },
};

export const Success: Story = {
    args: {
        state: 'success',
        defaultValue: 'valid@acme.dev',
    },
    parameters: {
        docs: {
            description: {
                story: 'Success visual treatment for positive validation states.',
            },
        },
    },
};

export const Small: Story = {
    args: {
        size: 'small',
    },
    parameters: {
        docs: {
            description: {
                story: 'Compact size variant for dense UIs such as tables or tight forms.',
            },
        },
    },
};

export const FullWidth: Story = {
    parameters: {
        ...paddedLayoutParameters,
        docs: {
            description: {
                story:
                    'Shows responsive full-width behavior when the input is placed inside a constrained container.',
            },
        },
    },
    args: {
        fullWidth: true,
    },
    render: (renderArgs) => (
        <div style={{ width: 'min(620px, 100%)' }}>
            <Input {...renderArgs} />
        </div>
    ),
};

export const SizeComparison: Story = {
    parameters: {
        ...paddedLayoutParameters,
        docs: {
            description: {
                story: 'Side-by-side comparison of available size tokens.',
            },
        },
    },
    render: (renderArgs) => (
        <div className={styles.comparisonStack}>
            <Input {...renderArgs} size="small" aria-label="Small input" placeholder="small@acme.dev" />
            <Input {...renderArgs} size="default" aria-label="Default input" placeholder="default@acme.dev" />
        </div>
    ),
};

export const StateComparison: Story = {
    parameters: {
        ...paddedLayoutParameters,
        docs: {
            description: {
                story: 'Side-by-side comparison of default, success, and error visual states.',
            },
        },
    },
    render: (renderArgs) => (
        <div className={styles.comparisonStack}>
            <Input {...renderArgs} state="default" aria-label="Default state input" />
            <Input {...renderArgs} state="success" aria-label="Success state input" />
            <Input {...renderArgs} state="error" aria-label="Error state input" />
        </div>
    ),
};

export const TypingInteraction: Story = {
    args: {
        'aria-label': 'Interaction input',
        defaultValue: '',
    },
    play: async ({ args: playArgs, canvasElement, step }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole('textbox', { name: /interaction input/i });

        await step('Focus and type text', async () => {
            await userEvent.click(input);
            await userEvent.type(input, 'typed@example.com');
            await expect(input).toHaveValue('typed@example.com');
        });

        await step('Assert callbacks', async () => {
            await expect(playArgs.onChange).toHaveBeenCalled();
            await expect(playArgs.onValueChange).toHaveBeenCalled();
        });
    },
    parameters: {
        docs: {
            description: {
                story: 'Interaction test that verifies text entry and event callback wiring.',
            },
        },
    },
};

export const KeyboardFocus: Story = {
    args: {
        'aria-label': 'Keyboard input',
    },
    play: async ({ canvasElement, step }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole('textbox', { name: /keyboard input/i });

        await step('Focus via tab', async () => {
            await userEvent.tab();
            await expect(input).toHaveFocus();
        });
    },
    parameters: {
        docs: {
            description: {
                story: 'Verifies keyboard tab navigation and focus visibility on the atom.',
            },
        },
    },
};
