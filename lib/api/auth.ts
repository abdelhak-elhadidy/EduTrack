import { api } from './core';
import {
    LoginDTO,
    LoginResult,
    VerifyOtpDTO,
    ForgotPasswordResult,
    VerifyResetOtpResult,
    ResetPasswordDTO,
    ChangePasswordDTO,
    ApiResponse,
    RegisterDTO,
    RegisterResult
} from './types';

export const authService = {
    login: (data: LoginDTO) =>
        api.post<LoginResult>('/api/auth/login', data, { requiresAuth: false }),

    verifyLoginOtp: (data: VerifyOtpDTO) =>
        api.post<LoginResult>('/api/auth/login/verify', data, { requiresAuth: false }),

    register: (data: RegisterDTO) =>
        api.post<RegisterResult>('/api/auth/register', data, { requiresAuth: false }),

    forgotPassword: (email: string) =>
        api.post<ForgotPasswordResult>(`/api/auth/password/forgot`, null, {
            params: { email },
            requiresAuth: false
        }),

    verifyResetOtp: (data: VerifyOtpDTO) =>
        api.post<VerifyResetOtpResult>('/api/auth/password/verifyotp', data, { requiresAuth: false }),

    resetPassword: (data: ResetPasswordDTO) =>
        api.post<ApiResponse>('/api/auth/password/reset', data, { requiresAuth: false }),

    changePassword: (data: ChangePasswordDTO) =>
        api.post<ApiResponse>('/api/auth/password/change', data),

    logout: () =>
        api.post<ApiResponse>('/api/auth/logout', {}),
};
