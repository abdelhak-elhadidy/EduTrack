import { api } from './core';
import { CreateSchoolRequest, ApiResponse } from './types';

export const schoolsService = {
    register: (data: CreateSchoolRequest) =>
        api.post<ApiResponse>('/api/Schools/register', data, { requiresAuth: false }),
};
