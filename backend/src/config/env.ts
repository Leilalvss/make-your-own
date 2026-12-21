import dotenv from "dotenv";

dotenv.config();

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret || jwtSecret.length < 64) {
    throw new Error(
        "JWT_SECRET doit contenir au moins 64 caractères."
    );
}

export const env = {
    PORT: Number(process.env.PORT ?? 3000),
    NODE_ENV: process.env.NODE_ENV ?? "development",
    CLIENT_URL: process.env.CLIENT_URL ?? "http://localhost:5173",
    JWT_SECRET: jwtSecret
};