const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

type RequestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface RequestOptions extends RequestInit {
    params?: Record<string, string | number | boolean | undefined>;
    requiresAuth?: boolean;
}

async function request<T>(
    endpoint: string,
    method: RequestMethod,
    options: RequestOptions = {}
): Promise<T> {
    const { params, requiresAuth = true, headers, ...customConfig } = options;

    // Build URL with query parameters
    const urlString = `${API_BASE_URL}${endpoint}`;
    const url = new URL(urlString, typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                url.searchParams.append(key, String(value));
            }
        });
    }

    // Build headers
    const configHeaders: HeadersInit = {
        'Content-Type': 'application/json',
        ...headers,
    };

    if (requiresAuth) {
        const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
        if (token) {
            (configHeaders as Record<string, string>)['Authorization'] = `Bearer ${token}`;
        }
    }

    const config: RequestInit = {
        method,
        headers: configHeaders,
        ...customConfig,
    };

    try {
        const response = await fetch(url.toString(), config);

        // Handle 401 Unauthorized with Token Refresh
        if (response.status === 401) {
            // Prevent infinite loop if the refresh endpoint itself returns 401
            if (endpoint.includes('/token/refresh')) {
                if (typeof window !== 'undefined') {
                    localStorage.removeItem('token');
                    localStorage.removeItem('refreshToken');
                    localStorage.removeItem('userRole');
                    window.location.href = '/login';
                }
                throw new Error('Session expired');
            }

            const refreshToken = typeof window !== 'undefined' ? localStorage.getItem('refreshToken') : null;

            if (refreshToken) {
                try {
                    // Call refresh endpoint
                    const refreshUrlString = `${API_BASE_URL}/api/Auth/token/refresh`;
                    const refreshUrl = new URL(refreshUrlString, typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000');

                    const refreshResponse = await fetch(refreshUrl.toString(), {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            refreshtoken: refreshToken
                        }),
                    });

                    if (refreshResponse.ok) {
                        const refreshData = await refreshResponse.json();
                        if (refreshData.success && refreshData.auth?.token) {
                            // Update tokens
                            localStorage.setItem('token', refreshData.auth.token);
                            localStorage.setItem('refreshToken', refreshData.auth.refreshToken);

                            // Retry original request with new token
                            const newHeaders = { ...configHeaders } as Record<string, string>;
                            newHeaders['Authorization'] = `Bearer ${refreshData.auth.token}`;

                            const retryConfig = {
                                ...config,
                                headers: newHeaders
                            };

                            const retryResponse = await fetch(url.toString(), retryConfig);

                            // Process retry response
                            const retryData = await retryResponse.json();
                            if (!retryResponse.ok) {
                                throw new Error(retryData.message || `API Error: ${retryResponse.statusText}`);
                            }
                            return retryData as T;
                        }
                    }
                } catch (refreshError) {
                    console.error('Token refresh failed:', refreshError);
                }
            }

            // If we get here, refresh failed or no refresh token
            if (typeof window !== 'undefined') {
                localStorage.removeItem('token');
                localStorage.removeItem('refreshToken');
                localStorage.removeItem('userRole');
                window.location.href = '/login';
            }
            throw new Error('Unauthorized');
        }

        const data = await response.json();

        // You might want to throw if data.success is false, depending on how you want to handle errors
        // For now, we'll return the data as is, but check for HTTP error status
        if (!response.ok) {
            throw new Error(data.message || `API Error: ${response.statusText}`);
        }

        return data as T;
    } catch (error) {
        console.error(`API Request failed for ${endpoint}:`, error);
        throw error;
    }
}

export const api = {
    get: <T>(endpoint: string, options?: RequestOptions) =>
        request<T>(endpoint, 'GET', options),

    post: <T>(endpoint: string, body: any, options?: RequestOptions) =>
        request<T>(endpoint, 'POST', { ...options, body: JSON.stringify(body) }),

    put: <T>(endpoint: string, body: any, options?: RequestOptions) =>
        request<T>(endpoint, 'PUT', { ...options, body: JSON.stringify(body) }),

    delete: <T>(endpoint: string, options?: RequestOptions) =>
        request<T>(endpoint, 'DELETE', options),
};
