import type {
    Request,
    Response,
    NextFunction
} from "express";

import { AppError } from "../utils/AppError.js";

import {
    logSecurityEvent
} from "../utils/securityLogger.js";


export function errorMiddleware(
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void {

    if (res.headersSent) {
        next(error);
        return;
    }


    // ERREURS MÉTIER

    if (error instanceof AppError) {

        const details = {
            userId: req.user?.id,
            statusCode: error.statusCode
        };

        switch (error.code) {

            case "INVALID_CREDENTIALS":

                logSecurityEvent(
                    "WARN",
                    "LOGIN_FAILED",
                    details
                );

                break;

            case "INVALID_TOKEN":

                logSecurityEvent(
                    "WARN",
                    "INVALID_TOKEN",
                    details
                );

                break;

            case "INVALID_SESSION":

                logSecurityEvent(
                    "WARN",
                    "INVALID_SESSION",
                    details
                );

                break;

            case "FORBIDDEN":

                logSecurityEvent(
                    "WARN",
                    "ACCESS_DENIED",
                    details
                );

                break;

            case "INVALID_CSRF_TOKEN":

                logSecurityEvent(
                    "WARN",
                    "INVALID_CSRF_TOKEN",
                    details
                );

                break;

            case "INVALID_ORIGIN":

                logSecurityEvent(
                    "WARN",
                    "INVALID_ORIGIN",
                    details
                );

                break;
        }

        res.status(error.statusCode).json({
            success: false,
            error: {
                code: error.code,
                message: error.message
            }
        });

        return;
    }


    // ERREURS HTTP

    if (
        typeof error === "object" &&
        error !== null
    ) {

        const httpError = error as {
            status?: number;
            type?: string;
        };

        // Requête trop volumineuse.

        if (
            httpError.status === 413 ||
            httpError.type === "entity.too.large"
        ) {

            res.status(413).json({
                success: false,
                error: {
                    code: "PAYLOAD_TOO_LARGE",
                    message: "La requête est trop volumineuse."
                }
            });

            return;
        }

        // JSON invalide.

        if (
            httpError.type === "entity.parse.failed" ||
            (
                error instanceof SyntaxError &&
                httpError.status === 400
            )
        ) {

            res.status(400).json({
                success: false,
                error: {
                    code: "INVALID_JSON",
                    message: "Le format JSON est invalide."
                }
            });

            return;
        }

        // Encodage non pris en charge.

        if (httpError.status === 415) {

            res.status(415).json({
                success: false,
                error: {
                    code: "UNSUPPORTED_MEDIA_TYPE",
                    message: "Format de requête non pris en charge."
                }
            });

            return;
        }
    }


    // ERREUR INTERNE

    logSecurityEvent(
        "ERROR",
        "INTERNAL_ERROR",
        {
            userId: req.user?.id,
            statusCode: 500
        }
    );

    res.status(500).json({
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "Une erreur interne est survenue."
        }
    });
}