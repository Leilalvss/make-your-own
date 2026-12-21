import type {
    Request,
    Response,
    NextFunction
} from "express";

import {
    verifyCsrfToken
} from "../utils/csrf.js";

import { AppError } from "../utils/AppError.js";


export function csrfMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): void {

    // Les méthodes sans modification de données
    // ne nécessitent pas de token CSRF.

    const safeMethods = [
        "GET",
        "HEAD",
        "OPTIONS"
    ];

    if (safeMethods.includes(req.method)) {
        next();
        return;
    }

    // Vérifier que l'utilisateur est authentifié.

    if (!req.user) {
        next(
            new AppError(
                401,
                "UNAUTHORIZED",
                "Vous devez être connecté."
            )
        );

        return;
    }

    // Récupérer le token envoyé par le frontend.

    const csrfToken = req.get("X-CSRF-Token");

    // Vérifier le token et son association à la session.

    if (
        !csrfToken ||
        !verifyCsrfToken(
            csrfToken,
            req.user.sessionId
        )
    ) {
        next(
            new AppError(
                403,
                "INVALID_CSRF_TOKEN",
                "Le token de sécurité CSRF est invalide."
            )
        );

        return;
    }

    next();
}