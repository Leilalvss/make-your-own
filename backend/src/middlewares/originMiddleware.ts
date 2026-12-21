import type {
    Request,
    Response,
    NextFunction
} from "express";

import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";


export function originMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
): void {

    const safeMethods = [
        "GET",
        "HEAD",
        "OPTIONS"
    ];

    if (safeMethods.includes(req.method)) {
        next();
        return;
    }

    const origin = req.get("Origin");

    if (!origin || origin !== env.CLIENT_URL) {

        next(
            new AppError(
                403,
                "INVALID_ORIGIN",
                "Origine de la requête non autorisée."
            )
        );

        return;
    }

    next();
}