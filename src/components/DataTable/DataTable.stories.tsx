import type { Meta, StoryObj } from '@storybook/react-vite';
import DataTable, { Column } from './DataTable';

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

const sampleData: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Peter Jones', email: 'peter@example.com', role: 'User' },
    { id: 4, name: 'Alice Johnson', email: 'alice@example.com', role: 'User' },
    { id: 5, name: 'Bob Williams', email: 'bob@example.com', role: 'Admin' },
];

const sampleColumns: Column<User>[] = [
    { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
    { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
    { key: 'email', title: 'Email', dataIndex: 'email', sortable: false },
    { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
];

const meta: Meta<typeof DataTable<User>> = {
    title: 'Components/DataTable',
    component: DataTable,
    tags: ['autodocs'],
    argTypes: {
        data: {
            description: 'The data to be displayed in the table.',
        },
        columns: {
            description: 'The column definitions for the table.',
        },
        loading: {
            control: 'boolean',
            description: 'Indicates a loading state.',
        },
        selectable: {
            control: 'boolean',
            description: 'Enables row selection.',
        },
    },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        data: sampleData,
        columns: sampleColumns,
    },
};

export const WithRowSelection: Story = {
    args: {
        data: sampleData,
        columns: sampleColumns,
        selectable: true,
    },
};

export const WithLoadingState: Story = {
    args: {
        data: [],
        columns: sampleColumns,
        loading: true,
    },
};

export const WithEmptyState: Story = {
    args: {
        data: [],
        columns: sampleColumns,
        selectable: true,
    },
};