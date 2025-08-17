// Define interfaces for data consistency
export interface UserData {
    id: number;
    name: string;
    role: string;
    city: string;
}

export interface Column<T> {
    key: keyof T;
    title: string;
    dataIndex: keyof T;
    sortable?: boolean;
}

// Data for the DataTable demo
export const demoData: UserData[] = [
    { id: 1, name: 'Anushree', role: 'Developer', city: 'Bangalore' },
    { id: 2, name: 'Anisha', role: 'Designer', city: 'Mumbai' },
    { id: 3, name: 'Siya', role: 'Project Manager', city: 'Delhi' },
    { id: 4, name: 'Drishti', role: 'QA Engineer', city: 'Pune' },
    { id: 5, name: 'Lakshmi', role: 'Data Analyst', city: 'Chennai' },
    { id: 6, name: 'Priya', role: 'UX Researcher', city: 'Hyderabad' },
];

export const demoColumns: Column<UserData>[] = [
    { key: 'id', title: 'ID', dataIndex: 'id', sortable: true },
    { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
    { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
    { key: 'city', title: 'City', dataIndex: 'city', sortable: true },
];
