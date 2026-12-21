import express from "express";

import request from "supertest";

import {
    describe,
    it,
    expect
} from "vitest";

import {
    roleMiddleware
} from "../../src/middlewares/roleMiddleware.js";

import {
    errorMiddleware
} from "../../src/middlewares/errorMiddleware.js";

import {
    ROLES
} from "../../src/constants/roles.js";

import type {
    Role
} from "../../src/constants/roles.js";


// CRÉER UNE APPLICATION DE TEST

function createTestApp(role?: Role) {

    const app = express();

    // Simuler un utilisateur authentifié.

    app.use((req, res, next) => {

        if (role) {

            req.user = {
                id: 1,
                role: role,
                sessionId: "test-session"
            };
        }

        next();
    });


    // Route réservée aux administrateurs.

    app.get(
        "/admin",

        roleMiddleware(ROLES.ADMIN),

        (req, res) => {

            res.status(200).json({
                success: true,
                message: "Accès administrateur autorisé."
            });
        }
    );


    // Route accessible aux deux rôles.

    app.get(
        "/profile",

        roleMiddleware(
            ROLES.STUDENT,
            ROLES.ADMIN
        ),

        (req, res) => {

            res.status(200).json({
                success: true
            });
        }
    );


    app.use(errorMiddleware);

    return app;
}


// TESTS DE SÉCURITÉ RBAC

describe("RBAC Security", () => {


    // TEST 1

    it("refuse un visiteur sur une route admin", async () => {

        const app = createTestApp();

        const response = await request(app)
            .get("/admin");

        expect(response.status).toBe(401);

        expect(response.body.error.code)
            .toBe("UNAUTHORIZED");
    });


    // TEST 2

    it("refuse un étudiant sur une route admin", async () => {

        const app = createTestApp(ROLES.STUDENT);

        const response = await request(app)
            .get("/admin");

        expect(response.status).toBe(403);

        expect(response.body.error.code)
            .toBe("FORBIDDEN");
    });


    // TEST 3

    it("autorise un administrateur sur une route admin", async () => {

        const app = createTestApp(ROLES.ADMIN);

        const response = await request(app)
            .get("/admin");

        expect(response.status).toBe(200);

        expect(response.body.success).toBe(true);
    });


    // TEST 4

    it("autorise un étudiant sur son profil", async () => {

        const app = createTestApp(ROLES.STUDENT);

        const response = await request(app)
            .get("/profile");

        expect(response.status).toBe(200);
    });


    // TEST 5

    it("autorise un administrateur sur son profil", async () => {

        const app = createTestApp(ROLES.ADMIN);

        const response = await request(app)
            .get("/profile");

        expect(response.status).toBe(200);
    });


    // TEST 6

    it("refuse un visiteur sur une route privée", async () => {

        const app = createTestApp();

        const response = await request(app)
            .get("/profile");

        expect(response.status).toBe(401);
    });


    // TEST 7

    it("refuse une tentative de falsification du rôle", async () => {

        const app = createTestApp(ROLES.STUDENT);

        const response = await request(app)
            .get("/admin?role=ADMIN")
            .set("X-Role", "ADMIN");

        expect(response.status).toBe(403);

        expect(response.body.error.code)
            .toBe("FORBIDDEN");
    });

});