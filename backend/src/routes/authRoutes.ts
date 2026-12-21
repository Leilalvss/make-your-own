import { Router } from "express";

import {
    register,
    login,
    logout,
    logoutAll,
    me
} from "../controllers/authController.js";

import {
    registerSchema,
    loginSchema
} from "../validators/authValidator.js";

import {
    authMiddleware
} from "../middlewares/authMiddleware.js";

import {
    validateMiddleware
} from "../middlewares/validateMiddleware.js";

import {
    csrfMiddleware
} from "../middlewares/csrfMiddleware.js";

import {
    loginLimiter,
    registerLimiter
} from "../middlewares/rateLimitMiddleware.js";


const router = Router();


// ROUTES PUBLIQUES

router.post(
    "/register",
    registerLimiter,
    validateMiddleware(registerSchema),
    register
);

router.post(
    "/login",
    loginLimiter,
    validateMiddleware(loginSchema),
    login
);


// ROUTES PRIVÉES

router.post(
    "/logout",
    authMiddleware,
    csrfMiddleware,
    logout
);

router.post(
    "/logout-all",
    authMiddleware,
    csrfMiddleware,
    logoutAll
);

router.get(
    "/me",
    authMiddleware,
    me
);


export default router;