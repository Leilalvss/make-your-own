import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";

import { corsOptions } from "./config/cors.js";
import { prisma } from "./config/database.js";

import routes from "./routes/index.js";

import {
    originMiddleware
} from "./middlewares/originMiddleware.js";

import {
    notFoundMiddleware
} from "./middlewares/notFoundMiddleware.js";

import {
    errorMiddleware
} from "./middlewares/errorMiddleware.js";


const app = express();


// CONFIGURATION DE SÉCURITÉ

app.disable("x-powered-by");

app.use(helmet());

app.use(cors(corsOptions));

app.use(originMiddleware);

app.use(express.json({
    limit: "100kb"
}));

app.use(cookieParser());


// VÉRIFICATION DE L'API

app.get("/api/health", (req, res) => {

    res.status(200).json({
        success: true,
        message: "CodeLearnWay API is running"
    });
});


// VÉRIFICATION DE LA BASE DE DONNÉES

app.get(
    "/api/health/database",
    async (req, res, next) => {

        try {

            await prisma.$queryRaw`SELECT 1`;

            res.status(200).json({
                success: true,
                message: "Database connection is working"
            });

        } catch (error) {
            next(error);
        }
    }
);


// ROUTES DE L'API

app.use("/api", routes);


// GESTION DES ERREURS

app.use(notFoundMiddleware);

app.use(errorMiddleware);


export default app;