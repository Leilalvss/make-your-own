import type {
    Request,
    Response,
    NextFunction
} from "express";

import {
    verifyToken,
    AUTH_COOKIE_NAME
} from "../utils/jwt.js";

import { AppError } from "../utils/AppError.js";

import {
    findUserById
} from "../repositories/userRepository.js";

import {
    validateSession
} from "../services/sessionService.js";


export async function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {

    try {

        // 1. Récupérer le JWT
        const token = req.cookies?.[AUTH_COOKIE_NAME];

        if (typeof token !== "string" || !token) {
            throw new AppError(
                401,
                "UNAUTHORIZED",
                "Vous devez être connecté."
            );
        }

        // 2. Vérifier la signature et l'expiration du JWT
        const payload = verifyToken(token);

        // 3. Vérifier la session dans PostgreSQL
        await validateSession(
            payload.sessionId,
            payload.userId
        );

        // 4. Vérifier que l'utilisateur existe toujours
        const user = await findUserById(payload.userId);

        if (!user) {
            throw new AppError(
                401,
                "UNAUTHORIZED",
                "Votre session est invalide."
            );
        }

        // 5. Enregistrer l'utilisateur authentifié
        req.user = {
            id: user.id,
            role: user.role,
            sessionId: payload.sessionId
        };

        // 6. Autoriser la suite de la requête
        next();

    } catch (error) {
        next(error);
    }
}