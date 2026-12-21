import type { Role } from "../constants/roles.js";

export interface AuthUser {
    id: number;
    role: Role;
    sessionId: string;
}

export interface TokenPayload {
    userId: number;
    sessionId: string;
}