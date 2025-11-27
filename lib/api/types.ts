export interface ApiResponse<T = any> {
    success: boolean;
    message?: string;
    errorCode?: string;
    data?: T;
    timestamp?: string;
    traceId?: string;
}

export interface AuthDetails {
    token: string;
    refreshToken: string;
    tokenExpiry: string;
}

export interface VerificationDetails {
    requiresOtpVerification: boolean;
    emailConfirmed: boolean;
    email?: string;
}

export interface UserDetails {
    id: string;
    userName: string;
    email: string;
    userType: string;
    roles: string[];
}

export interface LoginResult {
    success: boolean;
    message?: string;
    errorCode?: string;
    auth?: AuthDetails;
    verification?: VerificationDetails;
    user?: UserDetails;
}

export interface LoginDTO {
    email: string;
    password?: string;
}

export interface VerifyOtpDTO {
    email: string;
    otp?: string;
    code?: string;
}

export interface ForgotPasswordResult {
    success: boolean;
    message?: string;
    errorCode?: string;
    requiresVerification: boolean;
    otpExpiresAt?: string;
    remainingResends: number;
}

export interface VerifyResetOtpResult {
    success: boolean;
    message?: string;
    resetToken?: string;
}

export interface ResetPasswordDTO {
    email: string;
    resetToken: string;
    newPassword?: string;
}

export interface ChangePasswordDTO {
    currentPassword?: string;
    newPassword?: string;
    confirmNewPassword?: string;
}

export interface CreateSchoolRequest {
    name: string;
    email: string;
    addressCountry?: string;
    addressGovernrate?: string;
    addressCity?: string;
    addressLocation?: string;
    phone?: string;
}

export interface SchoolDTO {
    id?: string;
    name?: string;
    email?: string;
    addresscountry?: string;
    addressgovernrate?: string;
    addresscity?: string;
    addresslocation?: string;
    phone?: string;
    status?: string;
    createdDate?: string;
    logopath?: string;
}

export interface RegisterDTO {
    email: string;
    password?: string;
    fullName?: string;
    phoneNumber?: string;
}

export interface RegisterResult {
    success: boolean;
    message?: string;
}

export interface RefreshTokenRequest {
    refreshtoken?: string;
    useragent?: string;
    ip?: string;
}

export interface RefreshTokenResult {
    success: boolean;
    message?: string;
    errorCode?: string;
    auth?: AuthDetails;
    user?: UserDetails;
}

export interface GenericResponse<T> {
    statusCode: number;
    message: string;
    traceId: string;
    value: T;
}
