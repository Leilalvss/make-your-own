import { rateLimit } from "express-rate-limit";

import {
    logSecurityEvent
} from "../utils/securityLogger.js";


// LIMITATION DES CONNEXIONS

export const loginLimiter = rateLimit({

    windowMs: 15 * 60 * 1000,

    limit: 10,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    skipSuccessfulRequests: true,

    handler: (req, res) => {

        logSecurityEvent(
            "WARN",
            "RATE_LIMIT_EXCEEDED",
            {
                statusCode: 429
            }
        );

        res.status(429).json({
            success: false,
            error: {
                code: "TOO_MANY_LOGIN_ATTEMPTS",
                message: "Trop de tentatives de connexion. Réessayez plus tard."
            }
        });
    }
});


// LIMITATION DES INSCRIPTIONS

export const registerLimiter = rateLimit({

    windowMs: 60 * 60 * 1000,

    limit: 5,

    standardHeaders: "draft-7",

    legacyHeaders: false,

    handler: (req, res) => {

        logSecurityEvent(
            "WARN",
            "RATE_LIMIT_EXCEEDED",
            {
                statusCode: 429
            }
        );

        res.status(429).json({
            success: false,
            error: {
                code: "TOO_MANY_REGISTER_ATTEMPTS",
                message: "Trop de tentatives d'inscription. Réessayez plus tard."
            }
        });
    }
});