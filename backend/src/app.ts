import express from "express";
import cors from "cors";
import { corsOptions } from "./config/cors.js";
import { notFoundMiddleware } from "./middlewares/notFoundMiddleware.js";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";
import { prisma } from "./config/database.js";

const app = express();

app.disable("x-powered-by");

app.use(cors(corsOptions));
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "CodeLearnWay API is running"
    });
});

app.get("/api/health/database", async (req, res, next) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.status(200).json({
            success: true,
            message: "Database connection is working"
        });
    } catch (error) {
        next(error);
    }
});

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;