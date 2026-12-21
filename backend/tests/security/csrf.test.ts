import express from "express";

import request from "supertest";

import {
    describe,
    it,
    expect
} from "vitest";

import {
    generateCsrfToken,
    verifyCsrfToken
} from "../../src/utils/csrf.js";

import {
    csrfMiddleware
} from "../../src/middlewares/csrfMiddleware.js";

import {
    errorMiddleware
} from "../../src/middlewares/errorMiddleware.js";

import { ROLES } from "../../src/constants/roles.js";


// SESSIONS FICTIVES

const sessionId =
    "123e4567-e89b-42d3-a456-426614174000";

const otherSessionId =
    "123e4567-e89b-42d3-a456-426614174001";


// APPLICATION DE TEST

function createTestApp(authenticated = true) {

    const app = express();

    app.use((req, res, next) => {

        if (authenticated) {

            req.user = {
                id: 1,
                role: ROLES.STUDENT,
                sessionId: sessionId
            };
        }

        next();
    });


    app.use(csrfMiddleware);


    app.get("/test", (req, res) => {

        res.status(200).json({
            success: true
        });
    });


    app.post("/test", (req, res) => {

        res.status(200).json({
            success: true
        });
    });


    app.use(errorMiddleware);

    return app;
}


// TESTS DES TOKENS CSRF

describe("CSRF Token Security", () => {


    // TEST 1

    it("génère un token de 64 caractères hexadécimaux", () => {

        const token = generateCsrfToken(sessionId);

        expect(token).toMatch(/^[a-f0-9]{64}$/);
    });


    // TEST 2

    it("accepte un token CSRF valide", () => {

        const token = generateCsrfToken(sessionId);

        expect(
            verifyCsrfToken(token, sessionId)
        ).toBe(true);
    });


    // TEST 3

    it("refuse un token CSRF invalide", () => {

        expect(
            verifyCsrfToken("invalid-token", sessionId)
        ).toBe(false);
    });


    // TEST 4

    it("refuse un token appartenant à une autre session", () => {

        const token = generateCsrfToken(otherSessionId);

        expect(
            verifyCsrfToken(token, sessionId)
        ).toBe(false);
    });


    // TEST 5

    it("génère des tokens différents pour deux sessions", () => {

        const firstToken = generateCsrfToken(sessionId);

        const secondToken = generateCsrfToken(otherSessionId);

        expect(firstToken).not.toBe(secondToken);
    });


    // TEST 6

    it("refuse un token falsifié de longueur valide", () => {

        const token = generateCsrfToken(sessionId);

        const firstCharacter =
            token[0] === "a" ? "b" : "a";

        const modifiedToken =
            firstCharacter + token.slice(1);

        expect(
            verifyCsrfToken(modifiedToken, sessionId)
        ).toBe(false);
    });

});


// TESTS DU MIDDLEWARE CSRF

describe("CSRF Middleware Security", () => {


    // TEST 7

    it("autorise une requête GET sans token CSRF", async () => {

        const response = await request(createTestApp())
            .get("/test");

        expect(response.status).toBe(200);
    });


    // TEST 8

    it("refuse une requête POST sans token CSRF", async () => {

        const response = await request(createTestApp())
            .post("/test");

        expect(response.status).toBe(403);

        expect(response.body.error.code)
            .toBe("INVALID_CSRF_TOKEN");
    });


    // TEST 9

    it("refuse une requête POST avec un token invalide", async () => {

        const response = await request(createTestApp())
            .post("/test")
            .set("X-CSRF-Token", "invalid-token");

        expect(response.status).toBe(403);
    });


    // TEST 10

    it("autorise une requête POST avec un token valide", async () => {

        const token = generateCsrfToken(sessionId);

        const response = await request(createTestApp())
            .post("/test")
            .set("X-CSRF-Token", token);

        expect(response.status).toBe(200);
    });


    // TEST 11

    it("refuse une requête POST avec le token d'une autre session", async () => {

        const token = generateCsrfToken(otherSessionId);

        const response = await request(createTestApp())
            .post("/test")
            .set("X-CSRF-Token", token);

        expect(response.status).toBe(403);
    });


    // TEST 12

    it("refuse une requête POST non authentifiée", async () => {

        const response = await request(createTestApp(false))
            .post("/test");

        expect(response.status).toBe(401);
    });

});