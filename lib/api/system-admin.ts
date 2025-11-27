import { api } from './core';
import { SchoolDTO, ApiResponse, GenericResponse } from './types';

export const systemAdminService = {
    getPendingSchools: () =>
        api.get<SchoolDTO[]>('/api/SystemAdmin/GetPendingSchools'),

    approveSchool: (id: string) =>
        api.post<ApiResponse>('/api/SystemAdmin/ApproveSchool', null, { params: { Id: id } }),

    rejectSchool: (id: string) =>
        api.post<ApiResponse>('/api/SystemAdmin/RejectSchool', null, { params: { Id: id } }),

    getAllActiveSchools: () =>
        api.get<GenericResponse<SchoolDTO[]>>('/api/SystemAdmin/GetAllActiveSchools'),

    getSchoolById: (id: string) =>
        api.get<SchoolDTO>('/api/SystemAdmin/GetSchoolById', { params: { id } }),

    addNewSchool: (data: SchoolDTO) =>
        api.post<ApiResponse>('/api/SystemAdmin/AddNewSchool', data),

    deleteSchoolById: (id: string) =>
        api.delete<ApiResponse>('/api/SystemAdmin/DeleteSchoolById', { params: { id } }),
};