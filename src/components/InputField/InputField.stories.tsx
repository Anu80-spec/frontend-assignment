import type { Meta, StoryObj } from '@storybook/react-vite';
import InputField from './InputField';

const meta: Meta<typeof InputField> = {
    title: 'Components/InputField',
    component: InputField,
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['filled', 'outlined', 'ghost'],
            description: 'The visual style of the input field.',
        },
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            description: 'The size of the input field.',
        },
        disabled: {
            control: 'boolean',
            description: 'Disables the input field.',
        },
        invalid: {
            control: 'boolean',
            description: 'Sets the input to an invalid state.',
        },
        errorMessage: {
            control: 'text',
            description: 'Text to display when the input is invalid.',
        },
        helperText: {
            control: 'text',
            description: 'Helper text to display below the input.',
        },
        label: {
            control: 'text',
            description: 'Label for the input field.',
        },
        placeholder: {
            control: 'text',
            description: 'Placeholder text for the input.',
        },
        clearable: {
            control: 'boolean',
            description: 'Adds a clear button to the input.',
        },
    },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: 'Email Address',
        placeholder: 'john.doe@example.com',
        helperText: 'Enter your email.',
        variant: 'outlined',
        size: 'md',
    },
};

export const Invalid: Story = {
    args: {
        ...Default.args,
        invalid: true,
        errorMessage: 'Invalid email format.',
    },
};

export const Disabled: Story = {
    args: {
        ...Default.args,
        disabled: true,
    },
};

export const Filled: Story = {
    args: {
        ...Default.args,
        variant: 'filled',
    },
};

export const Ghost: Story = {
    args: {
        ...Default.args,
        variant: 'ghost',
        helperText: 'This is a ghost input field.'
    },
};

export const Clearable: Story = {
    args: {
        ...Default.args,
        clearable: true,
        label: 'Clearable Input',
        helperText: 'Type something and click the X to clear.'
    }
};

export const Small: Story = {
    args: {
        ...Default.args,
        size: 'sm',
        label: 'Small Input'
    }
};

export const Large: Story = {
    args: {
        ...Default.args,
        size: 'lg',
        label: 'Large Input'
    }
};