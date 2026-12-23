export interface LoginResponse {
    message: string;
    user: User;
    token: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string;
    created_at: string;
    updated_at: string;
    role: string;
}