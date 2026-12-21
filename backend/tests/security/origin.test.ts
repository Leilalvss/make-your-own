import express from "express";

import request from "supertest";

import {
    describe,
    it,
    expect
} from "vitest";

import {
    originMiddleware
} from "../../src/middlewares/originMiddleware.js";

import {
    errorMiddleware
} from "../../src/middlewares/errorMiddleware.js";

import { env } from "../../src/config/env.js";


// APPLICATION DE TEST

function createTestApp() {

    const app = express();

    app.use(originMiddleware);

    app.all("/test", (req, res) => {

        res.status(200).json({
            success: true
        });
    });

    app.use(errorMiddleware);

    return app;
}


describe("Origin Security", () => {


    // TEST 1

    it("autorise une requête GET sans origine", async () => {

        const response = await request(createTestApp())
            .get("/test");

        expect(response.status).toBe(200);
    });


    // TEST 2

    it("autorise une requête POST depuis le frontend", async () => {

        const response = await request(createTestApp())
            .post("/test")
            .set("Origin", env.CLIENT_URL);

        expect(response.status).toBe(200);
    });


    // TEST 3

    it("refuse une requête POST sans origine", async () => {

        const response = await request(createTestApp())
            .post("/test");

        expect(response.status).toBe(403);

        expect(response.body.error.code)
            .toBe("INVALID_ORIGIN");
    });


    // TEST 4

    it("refuse une origine étrangère", async () => {

        const response = await request(createTestApp())
            .post("/test")
            .set("Origin", "https://attacker.example");

        expect(response.status).toBe(403);
    });


    // TEST 5

    it("refuse une origine null", async () => {

        const response = await request(createTestApp())
            .post("/test")
            .set("Origin", "null");

        expect(response.status).toBe(403);
    });


    // TEST 6

    it("refuse une requête PUT non autorisée", async () => {

        const response = await request(createTestApp())
            .put("/test")
            .set("Origin", "https://attacker.example");

        expect(response.status).toBe(403);
    });


    // TEST 7

    it("refuse une requête PATCH non autorisée", async () => {

        const response = await request(createTestApp())
            .patch("/test")
            .set("Origin", "https://attacker.example");

        expect(response.status).toBe(403);
    });


    // TEST 8

    it("refuse une requête DELETE non autorisée", async () => {

        const response = await request(createTestApp())
            .delete("/test")
            .set("Origin", "https://attacker.example");

        expect(response.status).toBe(403);
    });


    // TEST 9

    it("autorise une requête OPTIONS", async () => {

        const response = await request(createTestApp())
            .options("/test");

        expect(response.status).toBe(200);
    });

});