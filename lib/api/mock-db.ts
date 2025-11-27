import { SchoolDTO } from './types';

// Simple in-memory mock DB shared by temporary API routes.
// NOTE: This is ephemeral and resets when the server restarts.

const now = () => new Date().toISOString();

let schools: SchoolDTO[] = [
    {
        id: 'sch-1',
        name: 'Greenfield High',
        email: 'contact@greenfield.example',
        phone: '0123456789',
        status: 'Pending',
        createdDate: now(),
    },
    {
        id: 'sch-2',
        name: 'Riverside Primary',
        email: 'hello@riverside.example',
        phone: '0987654321',
        status: 'Active',
        createdDate: now(),
    },
];

export const mockDb = {
    list: () => schools,

    getPending: () => schools.filter((s) => s.status === 'Pending'),

    getAllActive: () => schools.filter((s) => s.status === 'Active'),

    getById: (id?: string) => schools.find((s) => s.id === id) || null,

    add: (data: SchoolDTO) => {
        const id = `sch-${Math.random().toString(36).slice(2, 9)}`;
        const newSchool: SchoolDTO = {
            ...data,
            id,
            status: data.status || 'Pending',
            createdDate: now(),
        };
        schools.push(newSchool);
        return newSchool;
    },

    approve: (id?: string) => {
        const s = schools.find((x) => x.id === id);
        if (!s) return null;
        s.status = 'Active';
        return s;
    },

    reject: (id?: string) => {
        const s = schools.find((x) => x.id === id);
        if (!s) return null;
        s.status = 'Rejected';
        return s;
    },

    deleteById: (id?: string) => {
        const idx = schools.findIndex((x) => x.id === id);
        if (idx === -1) return false;
        schools.splice(idx, 1);
        return true;
    },
};

export default mockDb;
