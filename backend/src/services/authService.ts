import {
    findUserByEmail,
    findUserById,
    createUser
} from "../repositories/userRepository.js";

import {
    hashPassword,
    comparePassword,
    compareDummyPassword
} from "../utils/password.js";

import {
    createAuthSession,
    terminateSession,
    terminateAllSessions
} from "./sessionService.js";

import { AppError } from "../utils/AppError.js";

import {
    logSecurityEvent
} from "../utils/securityLogger.js";

import type {
    RegisterInput,
    LoginInput
} from "../validators/authValidator.js";

import { Prisma } from "../generated/prisma/client.js";


// INSCRIPTION

export async function registerUser(data: RegisterInput) {

    const existingUser = await findUserByEmail(data.email);

    if (existingUser) {

        throw new AppError(
            409,
            "EMAIL_ALREADY_EXISTS",
            "Cette adresse email est déjà utilisée."
        );
    }

    const passwordHash = await hashPassword(data.password);

    try {

        const user = await createUser({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            passwordHash: passwordHash
        });

        logSecurityEvent(
            "INFO",
            "REGISTER_SUCCESS",
            {
                userId: user.id,
                statusCode: 201
            }
        );

        return user;

    } catch (error) {

        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {

            throw new AppError(
                409,
                "EMAIL_ALREADY_EXISTS",
                "Cette adresse email est déjà utilisée."
            );
        }

        throw error;
    }
}


// CONNEXION

export async function loginUser(data: LoginInput) {

    const user = await findUserByEmail(data.email);

    if (!user) {

        await compareDummyPassword(data.password);

        throw new AppError(
            401,
            "INVALID_CREDENTIALS",
            "L'adresse email ou le mot de passe est incorrect."
        );
    }

    const isPasswordValid = await comparePassword(
        data.password,
        user.passwordHash
    );

    if (!isPasswordValid) {

        throw new AppError(
            401,
            "INVALID_CREDENTIALS",
            "L'adresse email ou le mot de passe est incorrect."
        );
    }

    const publicUser = await findUserById(user.id);

    if (!publicUser) {

        throw new AppError(
            401,
            "INVALID_CREDENTIALS",
            "L'adresse email ou le mot de passe est incorrect."
        );
    }

    const session = await createAuthSession(user.id);

    logSecurityEvent(
        "INFO",
        "LOGIN_SUCCESS",
        {
            userId: user.id,
            statusCode: 200
        }
    );

    return {
        token: session.token,
        user: publicUser
    };
}


// DÉCONNEXION

export async function logoutUser(
    sessionId: string,
    userId: number
): Promise<void> {

    await terminateSession(sessionId, userId);

    logSecurityEvent(
        "INFO",
        "LOGOUT_SUCCESS",
        {
            userId: userId,
            statusCode: 200
        }
    );
}


// DÉCONNEXION DE TOUS LES APPAREILS

export async function logoutAllDevices(
    userId: number
): Promise<void> {

    await terminateAllSessions(userId);

    logSecurityEvent(
        "INFO",
        "LOGOUT_ALL_SUCCESS",
        {
            userId: userId,
            statusCode: 200
        }
    );
}


// UTILISATEUR CONNECTÉ

export async function getCurrentUser(userId: number) {

    const user = await findUserById(userId);

    if (!user) {

        throw new AppError(
            404,
            "USER_NOT_FOUND",
            "Utilisateur introuvable."
        );
    }

    return user;
}