import request from "supertest";

import { randomUUID } from "node:crypto";

import {
    describe,
    it,
    expect,
    beforeAll,
    afterAll
} from "vitest";

import app from "../../src/app.js";

import { prisma } from "../../src/config/database.js";

import { env } from "../../src/config/env.js";

import {
    AUTH_COOKIE_NAME,
    verifyToken
} from "../../src/utils/jwt.js";


// UTILISATEUR FICTIF UNIQUE

const testUser = {

    firstName: "Integration",

    lastName: "Test",

    email: `test-${randomUUID()}@example.com`,

    password: "IntegrationPassword2026!",

    confirmPassword: "IntegrationPassword2026!"
};


// VÉRIFIER LA BASE RÉELLEMENT CONNECTÉE

beforeAll(async () => {

    const result = await prisma.$queryRaw<
        { database: string }[]
    >`SELECT current_database() AS database`;

    if (result[0]?.database !== "codelearnway_test") {

        throw new Error(
            "Connexion à une base non autorisée."
        );
    }

});


// SUPPRIMER UNIQUEMENT NOTRE UTILISATEUR DE TEST

afterAll(async () => {

    try {

        const result = await prisma.$queryRaw<
            { database: string }[]
        >`SELECT current_database() AS database`;

        if (result[0]?.database === "codelearnway_test") {

            await prisma.user.deleteMany({

                where: {

                    email: testUser.email
                }
            });
        }

    } finally {

        await prisma.$disconnect();
    }

});


// INSCRIRE UN UTILISATEUR

async function registerTestUser() {

    return request(app)

        .post("/api/auth/register")

        .set("Origin", env.CLIENT_URL)

        .send(testUser);
}


// CONNECTER UN UTILISATEUR

async function loginTestUser() {

    const response = await request(app)

        .post("/api/auth/login")

        .set("Origin", env.CLIENT_URL)

        .send({

            email: testUser.email,

            password: testUser.password
        });


    expect(response.status).toBe(200);


    // Récupérer le cookie d'authentification.

    const cookies = response.headers["set-cookie"] as
        unknown as string[];


    const authCookie = cookies?.find(cookie =>
        cookie.startsWith(`${AUTH_COOKIE_NAME}=`)
    );


    if (!authCookie) {

        throw new Error(
            "Cookie d'authentification introuvable."
        );
    }


    const cookie = authCookie.split(";")[0]!;

    const token = cookie.slice(
        AUTH_COOKIE_NAME.length + 1
    );

    const payload = verifyToken(token);


    return {

        response,

        cookie,

        csrfToken: response.body.csrfToken as string,

        sessionId: payload.sessionId,

        userId: payload.userId
    };
}


// TESTS D'INTÉGRATION
describe("Authentication Integration", () => {

    // TEST 1 : INSCRIPTION

    it("inscrit un utilisateur dans PostgreSQL", async () => {

        const response = await registerTestUser();

        expect(response.status).toBe(201);

        expect(response.body.success).toBe(true);


        const user = await prisma.user.findUnique({

            where: {

                email: testUser.email
            }
        });


        expect(user).not.toBeNull();

        expect(user?.role).toBe("STUDENT");

        expect(user?.xp).toBe(0);

        expect(user?.level).toBe(1);

        expect(user?.passwordHash)
            .not.toBe(testUser.password);

        expect(response.body.data)
            .not.toHaveProperty("passwordHash");

    });


    // TEST 2 : EMAIL EXISTANT

    it("refuse une inscription avec un email existant", async () => {

        const response = await registerTestUser();

        expect(response.status).toBe(409);

        expect(response.body.error.code)
            .toBe("EMAIL_ALREADY_EXISTS");

    });


    // TEST 3 : CONNEXION

    it("connecte un utilisateur avec ses identifiants", async () => {

        const login = await loginTestUser();

        expect(login.response.body.success).toBe(true);

        expect(login.response.body.data.email)
            .toBe(testUser.email);

        expect(login.response.body.data)
            .not.toHaveProperty("passwordHash");

        expect(login.csrfToken)
            .toMatch(/^[a-f0-9]{64}$/);

    });


    // TEST 4 : MOT DE PASSE INCORRECT

    it("refuse un mot de passe incorrect", async () => {

        const response = await request(app)

            .post("/api/auth/login")

            .set("Origin", env.CLIENT_URL)

            .send({

                email: testUser.email,

                password: "WrongPassword2026!"
            });


        expect(response.status).toBe(401);

        expect(response.body.error.code)
            .toBe("INVALID_CREDENTIALS");

    });


    // TEST 5 : SESSION EN BASE

    it("crée une véritable session PostgreSQL", async () => {

        const login = await loginTestUser();

        const session = await prisma.session.findUnique({

            where: {

                id: login.sessionId
            }
        });


        expect(session).not.toBeNull();

        expect(session?.userId).toBe(login.userId);

        expect(session?.revokedAt).toBeNull();

        expect(session!.expiresAt.getTime())
            .toBeGreaterThan(Date.now());

    });


    // TEST 6 : SÉCURITÉ DU COOKIE

    it("configure un cookie HttpOnly et SameSite Strict", async () => {

        const login = await loginTestUser();

        const cookies = login.response.headers["set-cookie"];

        const cookieHeader = String(cookies);

        expect(cookieHeader).toContain("HttpOnly");

        expect(cookieHeader).toContain("SameSite=Strict");

        expect(cookieHeader).toContain("Path=/");

        expect(cookieHeader).toContain("Max-Age=3600");

    });


    // TEST 7 : PROFIL AUTHENTIFIÉ

    it("autorise un utilisateur à récupérer son profil", async () => {

        const login = await loginTestUser();

        const response = await request(app)

            .get("/api/auth/me")

            .set("Cookie", login.cookie);


        expect(response.status).toBe(200);

        expect(response.body.data.email)
            .toBe(testUser.email);

        expect(response.body.data)
            .not.toHaveProperty("passwordHash");

        expect(response.body.csrfToken)
            .toBe(login.csrfToken);

    });


    // TEST 8 : ABSENCE DE COOKIE

    it("refuse un visiteur non authentifié", async () => {

        const response = await request(app)

            .get("/api/auth/me");


        expect(response.status).toBe(401);

        expect(response.body.error.code)
            .toBe("UNAUTHORIZED");

    });


    // TEST 9 : JWT FALSIFIÉ

    it("refuse un cookie contenant un faux JWT", async () => {

        const response = await request(app)

            .get("/api/auth/me")

            .set(
                "Cookie",
                `${AUTH_COOKIE_NAME}=fake-token`
            );


        expect(response.status).toBe(401);

        expect(response.body.error.code)
            .toBe("INVALID_TOKEN");

    });


    // TEST 10 : DÉCONNEXION SANS CSRF

    it("refuse une déconnexion sans token CSRF", async () => {

        const login = await loginTestUser();

        const response = await request(app)

            .post("/api/auth/logout")

            .set("Origin", env.CLIENT_URL)

            .set("Cookie", login.cookie);


        expect(response.status).toBe(403);

        expect(response.body.error.code)
            .toBe("INVALID_CSRF_TOKEN");

    });


    // TEST 11 : DÉCONNEXION VALIDE

    it("révoque la session lors de la déconnexion", async () => {

        const login = await loginTestUser();

        const response = await request(app)

            .post("/api/auth/logout")

            .set("Origin", env.CLIENT_URL)

            .set("Cookie", login.cookie)

            .set("X-CSRF-Token", login.csrfToken);


        expect(response.status).toBe(200);


        const session = await prisma.session.findUnique({

            where: {

                id: login.sessionId
            }
        });


        expect(session).not.toBeNull();

        expect(session?.revokedAt)
            .toBeInstanceOf(Date);

    });


    // TEST 12 : RÉUTILISATION D'UN JWT RÉVOQUÉ

    it("refuse un ancien JWT après déconnexion", async () => {

        const login = await loginTestUser();

        const logout = await request(app)

            .post("/api/auth/logout")

            .set("Origin", env.CLIENT_URL)

            .set("Cookie", login.cookie)

            .set("X-CSRF-Token", login.csrfToken);


        expect(logout.status).toBe(200);


        const response = await request(app)

            .get("/api/auth/me")

            .set("Cookie", login.cookie);


        expect(response.status).toBe(401);

        expect(response.body.error.code)
            .toBe("INVALID_SESSION");

    });


    // TEST 13 : SESSION EXPIRÉE

    it("refuse une session expirée dans PostgreSQL", async () => {

        const login = await loginTestUser();


        await prisma.session.update({

            where: {

                id: login.sessionId
            },

            data: {

                expiresAt: new Date(Date.now() - 1000)
            }
        });


        const response = await request(app)

            .get("/api/auth/me")

            .set("Cookie", login.cookie);


        expect(response.status).toBe(401);

        expect(response.body.error.code)
            .toBe("INVALID_SESSION");

    });


    // TEST 14 : PLUSIEURS APPAREILS

    it("autorise plusieurs sessions pour un utilisateur", async () => {

        const firstLogin = await loginTestUser();

        const secondLogin = await loginTestUser();


        expect(firstLogin.sessionId)
            .not.toBe(secondLogin.sessionId);


        const firstResponse = await request(app)

            .get("/api/auth/me")

            .set("Cookie", firstLogin.cookie);


        const secondResponse = await request(app)

            .get("/api/auth/me")

            .set("Cookie", secondLogin.cookie);


        expect(firstResponse.status).toBe(200);

        expect(secondResponse.status).toBe(200);

    });


    // TEST 15 : DÉCONNEXION DE TOUS LES APPAREILS

    it("révoque toutes les sessions de l'utilisateur", async () => {

        const firstLogin = await loginTestUser();

        const secondLogin = await loginTestUser();


        const response = await request(app)

            .post("/api/auth/logout-all")

            .set("Origin", env.CLIENT_URL)

            .set("Cookie", firstLogin.cookie)

            .set("X-CSRF-Token", firstLogin.csrfToken);


        expect(response.status).toBe(200);


        const activeSessions = await prisma.session.count({

            where: {

                userId: firstLogin.userId,

                revokedAt: null
            }
        });


        expect(activeSessions).toBe(0);


        const firstResponse = await request(app)

            .get("/api/auth/me")

            .set("Cookie", firstLogin.cookie);


        const secondResponse = await request(app)

            .get("/api/auth/me")

            .set("Cookie", secondLogin.cookie);


        expect(firstResponse.status).toBe(401);

        expect(secondResponse.status).toBe(401);

    });

    // TEST 16 : UTILISATEUR INEXISTANT

it("refuse la connexion avec un email inexistant", async () => {

    const response = await request(app)
        .post("/api/auth/login")
        .set("Origin", env.CLIENT_URL)
        .send({
            email: `unknown-${randomUUID()}@example.com`,
            password: testUser.password
        });

    expect(response.status).toBe(401);

    expect(response.body.error.code)
        .toBe("INVALID_CREDENTIALS");

});


// TEST 17 : VALIDATION HTTP

it("refuse une inscription avec des données invalides", async () => {

    const response = await request(app)
        .post("/api/auth/register")
        .set("Origin", env.CLIENT_URL)
        .send({
            ...testUser,
            email: "invalid-email"
        });

    expect(response.status).toBe(400);

    expect(response.body.error.code)
        .toBe("VALIDATION_ERROR");

});


// TEST 18 : ÉLÉVATION DE PRIVILÈGES

it("refuse une inscription avec un rôle ADMIN injecté", async () => {

    const response = await request(app)
        .post("/api/auth/register")
        .set("Origin", env.CLIENT_URL)
        .send({
            ...testUser,
            role: "ADMIN"
        });

    expect(response.status).toBe(400);

    expect(response.body.error.code)
        .toBe("VALIDATION_ERROR");

});


// TEST 19 : VÉRIFICATION POSTGRESQL

it("confirme que PostgreSQL est accessible", async () => {

    const response = await request(app)
        .get("/api/health/database");

    expect(response.status).toBe(200);

    expect(response.body.success).toBe(true);

});


// TEST 20 : VALIDATION DE LA CONNEXION

it("refuse une connexion sans mot de passe", async () => {

    const response = await request(app)
        .post("/api/auth/login")
        .set("Origin", env.CLIENT_URL)
        .send({
            email: testUser.email
        });

    expect(response.status).toBe(400);

    expect(response.body.error.code)
        .toBe("VALIDATION_ERROR");

});


});