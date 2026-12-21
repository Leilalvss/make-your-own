import type {
    Request,
    Response,
    NextFunction
} from "express";

import type { Role } from "../constants/roles.js";

import { AppError } from "../utils/AppError.js";


// VÉRIFIER LES PERMISSIONS

export function roleMiddleware(
    ...allowedRoles: Role[]
) {

    return (
        req: Request,
        res: Response,
        next: NextFunction
    ): void => {

        // Vérifier l'authentification.

        if (!req.user) {

            next(new AppError(
                401,
                "UNAUTHORIZED",
                "Vous devez être connecté."
            ));

            return;
        }

        // Vérifier le rôle.

        if (!allowedRoles.includes(req.user.role)) {

            next(new AppError(
                403,
                "FORBIDDEN",
                "Vous ne disposez pas des permissions nécessaires."
            ));

            return;
        }

        // Autoriser la requête.

        next();
    };
}