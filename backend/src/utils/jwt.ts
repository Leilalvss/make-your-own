import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import type { TokenPayload } from "../types/auth.types.js";
import { AppError } from "./AppError.js";

export const AUTH_COOKIE_NAME = "codelearnway_token";

export const TOKEN_DURATION = 60 * 60;


// GÉNÉRER UN JWT

export function generateToken(
    userId: number,
    sessionId: string
): string {

    const payload: TokenPayload = {
        userId: userId,
        sessionId: sessionId
    };

    return jwt.sign(payload, env.JWT_SECRET, {
        algorithm: "HS256",
        expiresIn: TOKEN_DURATION,
        issuer: "codelearnway",
        audience: "codelearnway-client"
    });
}


// VÉRIFIER UN JWT

export function verifyToken(token: string): TokenPayload {

    try {

        const decoded = jwt.verify(
            token,
            env.JWT_SECRET,
            {
                algorithms: ["HS256"],
                issuer: "codelearnway",
                audience: "codelearnway-client"
            }
        );

        if (
            typeof decoded === "string" ||
            typeof decoded.userId !== "number" ||
            !Number.isSafeInteger(decoded.userId) ||
            decoded.userId <= 0 ||
            typeof decoded.sessionId !== "string" ||
            !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(decoded.sessionId) ||
            typeof decoded.exp !== "number"
        ) {
            throw new Error("Invalid token payload");
        }

        return {
            userId: decoded.userId,
            sessionId: decoded.sessionId
        };

    } catch {

        throw new AppError(
            401,
            "INVALID_TOKEN",
            "Votre session est invalide ou expirée."
        );
    }
}