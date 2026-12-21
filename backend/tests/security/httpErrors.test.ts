import express from "express";

import request from "supertest";

import {
    describe,
    it,
    expect
} from "vitest";

import app from "../../src/app.js";

import { env } from "../../src/config/env.js";

import {
    errorMiddleware
} from "../../src/middlewares/errorMiddleware.js";

import { AppError } from "../../src/utils/AppError.js";


// TESTS DES ERREURS HTTP

describe("HTTP Error Security", () => {


    // TEST 1 : ROUTE INEXISTANTE

    it("retourne 404 pour une route inexistante", async () => {

        const response = await request(app)
            .get("/api/unknown-route");

        expect(response.status).toBe(404);

    });


    // TEST 2 : JSON INVALIDE

    it("refuse un JSON mal formé", async () => {

        const response = await request(app)

            .post("/api/auth/login")

            .set("Origin", env.CLIENT_URL)

            .set("Content-Type", "application/json")

            .send('{"email":');


        expect(response.status).toBe(400);

        expect(response.body.error.code)
            .toBe("INVALID_JSON");

    });


    // TEST 3 : REQUÊTE TROP VOLUMINEUSE

    it("refuse une requête dépassant 100 Ko", async () => {

        const response = await request(app)

            .post("/api/auth/login")

            .set("Origin", env.CLIENT_URL)

            .send({
                email: "test@example.com",
                password: "a".repeat(110 * 1024)
            });


        expect(response.status).toBe(413);

        expect(response.body.error.code)
            .toBe("PAYLOAD_TOO_LARGE");

    });


    // TEST 4 : ORIGINE INTERDITE

    it("refuse une requête provenant d'une origine interdite", async () => {

        const response = await request(app)

            .post("/api/auth/login")

            .set("Origin", "https://attacker.example")

            .send({
                email: "test@example.com",
                password: "TestPassword2026!"
            });


        expect(response.status).toBe(403);

        expect(response.body.error.code)
            .toBe("INVALID_ORIGIN");

    });


    // TEST 5 : ERREUR INTERNE

    it("ne divulgue pas les détails d'une erreur interne", async () => {

        const testApp = express();


        testApp.get("/error", (req, res, next) => {

            next(new Error("INTERNAL_TEST_DETAILS"));

        });


        testApp.use(errorMiddleware);


        const response = await request(testApp)
            .get("/error");


        expect(response.status).toBe(500);

        expect(response.body.error.code)
            .toBe("INTERNAL_SERVER_ERROR");

        expect(JSON.stringify(response.body))
            .not.toContain("INTERNAL_TEST_DETAILS");

        expect(response.body)
            .not.toHaveProperty("stack");

    });


    // TEST 6 : ERREUR PERSONNALISÉE

    it("retourne correctement une AppError", async () => {

        const testApp = express();


        testApp.get("/error", (req, res, next) => {

            next(new AppError(
                403,
                "FORBIDDEN",
                "Accès interdit."
            ));

        });


        testApp.use(errorMiddleware);


        const response = await request(testApp)
            .get("/error");


        expect(response.status).toBe(403);

        expect(response.body.error.code)
            .toBe("FORBIDDEN");

        expect(response.body.success)
            .toBe(false);

    });


    // TEST 7 : HELMET

    it("configure les en-têtes de sécurité Helmet", async () => {

        const response = await request(app)
            .get("/api/health");


        expect(response.status).toBe(200);

        expect(response.headers["x-content-type-options"])
            .toBe("nosniff");

        expect(response.headers["x-frame-options"])
            .toBeDefined();

        expect(response.headers["content-security-policy"])
            .toBeDefined();

    });


    // TEST 8 : MASQUER EXPRESS

    it("ne divulgue pas la technologie du serveur", async () => {

        const response = await request(app)
            .get("/api/health");


        expect(response.headers["x-powered-by"])
            .toBeUndefined();

    });

});