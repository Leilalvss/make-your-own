import type {
    Request,
    Response,
    NextFunction
} from "express";

import type { ZodType } from "zod";
import { AppError } from "../utils/AppError.js";

export function validateMiddleware(schema: ZodType) {

    return (
        req: Request,
        res: Response,
        next: NextFunction
    ): void => {

        const validation = schema.safeParse(req.body);

        if (!validation.success) {

            next(new AppError(
                400,
                "VALIDATION_ERROR",
                validation.error.issues[0]?.message
                    ?? "Les données sont invalides."
            ));

            return;
        }

        req.body = validation.data;

        next();
    };
}