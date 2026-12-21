import {
    createSession,
    findSessionById,
    revokeSession,
    revokeAllUserSessions,
    deleteExpiredSessions
} from "../repositories/sessionRepository.js";

import {
    generateToken,
    TOKEN_DURATION
} from "../utils/jwt.js";

import { AppError } from "../utils/AppError.js";


// CRÉER UNE SESSION

export async function createAuthSession(userId: number) {

    const expiresAt = new Date(
        Date.now() + TOKEN_DURATION * 1000
    );

    const session = await createSession(
        userId,
        expiresAt
    );

    const token = generateToken(
        userId,
        session.id
    );

    return {
        token: token,
        sessionId: session.id,
        expiresAt: session.expiresAt
    };
}


// VÉRIFIER UNE SESSION

export async function validateSession(
    sessionId: string,
    userId: number
) {
    const session = await findSessionById(sessionId);

    if (
        !session ||
        session.userId !== userId ||
        session.revokedAt !== null ||
        session.expiresAt.getTime() <= Date.now()
    ) {
        throw new AppError(
            401,
            "INVALID_SESSION",
            "Votre session est invalide ou expirée."
        );
    }

    return session;
}


// TERMINER UNE SESSION

export async function terminateSession(
    sessionId: string,
    userId: number
) {
    await revokeSession(sessionId, userId);
}


// TERMINER TOUTES LES SESSIONS

export async function terminateAllSessions(userId: number) {

    await revokeAllUserSessions(userId);
}


// NETTOYER LES SESSIONS EXPIRÉES

export async function cleanupExpiredSessions() {

    return deleteExpiredSessions();
}