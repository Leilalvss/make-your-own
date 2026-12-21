import type {
    Request,
    Response,
    NextFunction,
    CookieOptions
} from "express";

import {
    registerUser,
    loginUser,
    logoutUser,
    logoutAllDevices,
    getCurrentUser
} from "../services/authService.js";

import {
    AUTH_COOKIE_NAME,
    TOKEN_DURATION,
    verifyToken
} from "../utils/jwt.js";

import { generateCsrfToken } from "../utils/csrf.js";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";


// CONFIGURATION DU COOKIE

const cookieOptions: CookieOptions = {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/"
};


// INSCRIPTION

export async function register(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {

    try {

        const user = await registerUser(req.body);

        res.status(201).json({
            success: true,
            message: "Votre compte a été créé avec succès.",
            data: user
        });

    } catch (error) {
        next(error);
    }
}


// CONNEXION

export async function login(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {

    try {

        const result = await loginUser(req.body);

        const payload = verifyToken(result.token);

        const csrfToken = generateCsrfToken(
            payload.sessionId
        );

        res.cookie(
            AUTH_COOKIE_NAME,
            result.token,
            {
                ...cookieOptions,
                maxAge: TOKEN_DURATION * 1000
            }
        );

        res.set("Cache-Control", "no-store");

        res.status(200).json({
            success: true,
            message: "Connexion réussie.",
            data: result.user,
            csrfToken: csrfToken
        });

    } catch (error) {
        next(error);
    }
}


// DÉCONNEXION

export async function logout(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {

    try {

        if (!req.user) {
            throw new AppError(
                401,
                "UNAUTHORIZED",
                "Vous devez être connecté."
            );
        }

        await logoutUser(
            req.user.sessionId,
            req.user.id
        );

        res.clearCookie(
            AUTH_COOKIE_NAME,
            cookieOptions
        );

        res.status(200).json({
            success: true,
            message: "Déconnexion réussie."
        });

    } catch (error) {
        next(error);
    }
}


// DÉCONNEXION DE TOUS LES APPAREILS

export async function logoutAll(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {

    try {

        if (!req.user) {
            throw new AppError(
                401,
                "UNAUTHORIZED",
                "Vous devez être connecté."
            );
        }

        await logoutAllDevices(req.user.id);

        res.clearCookie(
            AUTH_COOKIE_NAME,
            cookieOptions
        );

        res.status(200).json({
            success: true,
            message: "Toutes vos sessions ont été révoquées."
        });

    } catch (error) {
        next(error);
    }
}


// UTILISATEUR CONNECTÉ

export async function me(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {

    try {

        if (!req.user) {
            throw new AppError(
                401,
                "UNAUTHORIZED",
                "Vous devez être connecté."
            );
        }

        const user = await getCurrentUser(req.user.id);

        const csrfToken = generateCsrfToken(
            req.user.sessionId
        );

        res.set("Cache-Control", "no-store");

        res.status(200).json({
            success: true,
            data: user,
            csrfToken: csrfToken
        });

    } catch (error) {
        next(error);
    }
}