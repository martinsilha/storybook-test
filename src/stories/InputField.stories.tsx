import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { InputField } from './InputField';
import styles from './InputField.module.css';

const sizeOptions = ['small', 'default'] as const;
const stateOptions = ['default', 'success', 'error'] as const;

type InputFieldMeta = Meta<typeof InputField>;
type InputFieldStory = StoryObj<InputFieldMeta>;
type InputFieldParameters = NonNullable<InputFieldMeta['parameters']>;
type InputFieldArgs = NonNullable<InputFieldMeta['args']>;
type InputFieldArgTypes = NonNullable<InputFieldMeta['argTypes']>;
type InputFieldStoryParameters = NonNullable<InputFieldStory['parameters']>;

const parameters: InputFieldParameters = {
    layout: 'centered',
    controls: {
        expanded: true,
        sort: 'requiredFirst',
    },
    docs: {
        description: {
            component: 'Input field molecule composed from Label + Input atom + helper/error messaging.',
        },
    },
};

const args: InputFieldArgs = {
    label: 'Email address',
    placeholder: 'name@company.com',
    helperText: 'Use your work email address.',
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

const argTypes: InputFieldArgTypes = {
    label: {
        control: 'text',
        description: 'Visible field label',
        table: {
            category: 'Content',
        },
    },
    placeholder: {
        control: 'text',
        description: 'Input placeholder text',
        table: {
            category: 'Content',
        },
    },
    helperText: {
        control: 'text',
        description: 'Assistive copy shown below the field',
        table: {
            category: 'Content',
        },
    },
    errorText: {
        control: 'text',
        description: 'Error copy shown below the field',
        table: {
            category: 'Content',
        },
    },
    state: {
        control: 'inline-radio',
        options: stateOptions,
        description: 'Validation state when no explicit error text is provided',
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
        description: 'Stretches field to available width',
        table: {
            category: 'Layout',
            defaultValue: { summary: 'false' },
        },
    },
    required: {
        control: 'boolean',
        description: 'Sets required semantics and marker',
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
    defaultValue: {
        control: 'text',
        description: 'Initial uncontrolled value',
        table: {
            category: 'State',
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

const paddedLayoutParameters: InputFieldStoryParameters = {
    layout: 'padded',
};

const meta = {
    id: 'molecules-forms-input-field',
    title: 'Molecules/Forms/InputField',
    component: InputField,
    tags: ['autodocs', 'new', 'code-only'],
    parameters,
    args,
    argTypes,
} satisfies InputFieldMeta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Required: Story = {
    args: {
        required: true,
    },
};

export const WithValue: Story = {
    args: {
        defaultValue: 'engineer@acme.dev',
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        defaultValue: 'locked@acme.dev',
    },
};

export const ReadOnly: Story = {
    args: {
        readOnly: true,
        defaultValue: 'readonly@acme.dev',
        helperText: 'This field is managed by SSO.',
    },
};

export const Invalid: Story = {
    args: {
        defaultValue: 'wrong@',
        errorText: 'Enter a valid email format.',
    },
};

export const Success: Story = {
    args: {
        state: 'success',
        defaultValue: 'valid@acme.dev',
        helperText: 'Looks good. We will use this for notifications.',
    },
};

export const Small: Story = {
    args: {
        size: 'small',
    },
};

export const FullWidth: Story = {
    parameters: paddedLayoutParameters,
    args: {
        fullWidth: true,
    },
    render: (renderArgs) => (
        <div style={{ width: 'min(620px, 100%)' }}>
            <InputField {...renderArgs} />
        </div>
    ),
};

export const SizeComparison: Story = {
    parameters: paddedLayoutParameters,
    render: (renderArgs) => (
        <div className={styles.comparisonStack}>
            <InputField
                {...renderArgs}
                size="small"
                label="Small input"
                helperText="Compact for dense layouts."
                placeholder="small@acme.dev"
            />
            <InputField
                {...renderArgs}
                size="default"
                label="Default input"
                helperText="Baseline field for forms."
                placeholder="default@acme.dev"
            />
        </div>
    ),
};

export const ValidationComparison: Story = {
    parameters: paddedLayoutParameters,
    render: (renderArgs) => (
        <div className={styles.comparisonStack}>
            <InputField {...renderArgs} label="Default" helperText="No validation feedback yet." />
            <InputField
                {...renderArgs}
                label="Success"
                state="success"
                defaultValue="valid@acme.dev"
                helperText="Email address is available."
            />
            <InputField
                {...renderArgs}
                label="Error"
                defaultValue="not-an-email"
                errorText="Enter a valid email address."
            />
        </div>
    ),
};

export const TypingInteraction: Story = {
    args: {
        label: 'Interaction field',
        helperText: 'Type and verify event hooks.',
        defaultValue: '',
    },
    play: async ({ args: playArgs, canvasElement, step }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole('textbox', { name: /interaction field/i });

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
};

export const KeyboardFocus: Story = {
    args: {
        label: 'Keyboard field',
        helperText: 'Focus me with tab navigation.',
    },
    play: async ({ canvasElement, step }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole('textbox', { name: /keyboard field/i });

        await step('Focus via tab', async () => {
            await userEvent.tab();
            await expect(input).toHaveFocus();
        });
    },
};
