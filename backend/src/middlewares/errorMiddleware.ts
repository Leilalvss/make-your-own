import type {
    Request,
    Response,
    NextFunction
} from "express";

export function errorMiddleware(
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void {
    if (res.headersSent) {
        next(err);
        return;
    }

    console.error("Une erreur est survenue.");

    res.status(500).json({
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "Une erreur interne est survenue."
        }
    });
}