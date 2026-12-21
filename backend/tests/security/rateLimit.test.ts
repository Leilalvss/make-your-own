import express from "express";

import request from "supertest";

import {
    describe,
    it,
    expect
} from "vitest";

import {
    loginLimiter,
    registerLimiter
} from "../../src/middlewares/rateLimitMiddleware.js";


// APPLICATION DE TEST

const app = express();


// ROUTE DE CONNEXION SIMULÉE

app.post("/login", loginLimiter, (req, res) => {

    res.status(401).json({
        success: false
    });
});


// ROUTE D'INSCRIPTION SIMULÉE

app.post("/register", registerLimiter, (req, res) => {

    res.status(201).json({
        success: true
    });
});


// TESTS DU RATE LIMITING

describe("Rate Limiting Security", () => {


    // TEST 1

    it("bloque la onzième tentative de connexion échouée", async () => {

        for (let i = 0; i < 10; i++) {

            const response = await request(app)
                .post("/login");

            expect(response.status).toBe(401);
        }


        const response = await request(app)
            .post("/login");


        expect(response.status).toBe(429);

        expect(response.body.error.code)
            .toBe("TOO_MANY_LOGIN_ATTEMPTS");

    });


    // TEST 2

    it("bloque la sixième tentative d'inscription", async () => {

        for (let i = 0; i < 5; i++) {

            const response = await request(app)
                .post("/register");

            expect(response.status).toBe(201);
        }


        const response = await request(app)
            .post("/register");


        expect(response.status).toBe(429);

        expect(response.body.error.code)
            .toBe("TOO_MANY_REGISTER_ATTEMPTS");

    });

});