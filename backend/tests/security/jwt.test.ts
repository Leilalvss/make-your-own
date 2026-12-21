import jwt from "jsonwebtoken";

import {
    describe,
    it,
    expect
} from "vitest";

import {
    generateToken,
    verifyToken,
    TOKEN_DURATION
} from "../../src/utils/jwt.js";

import { env } from "../../src/config/env.js";


// DONNÉES FICTIVES

const userId = 1;

const sessionId =
    "123e4567-e89b-42d3-a456-426614174000";


// CRÉER UN TOKEN DE TEST

function createTestToken(
    payload: object,
    options: jwt.SignOptions = {}
): string {

    return jwt.sign(payload, env.JWT_SECRET, {

        algorithm: "HS256",
        issuer: "codelearnway",
        audience: "codelearnway-client",
        expiresIn: TOKEN_DURATION,

        ...options
    });
}


describe("JWT Security", () => {


    // TEST 1

    it("génère un token JWT", () => {

        const token = generateToken(userId, sessionId);

        expect(typeof token).toBe("string");

        expect(token.split(".")).toHaveLength(3);
    });


    // TEST 2

    it("accepte un token valide", () => {

        const token = generateToken(userId, sessionId);

        const payload = verifyToken(token);

        expect(payload.userId).toBe(userId);

        expect(payload.sessionId).toBe(sessionId);
    });


    // TEST 3

    it("refuse un token invalide", () => {

        expect(() => {

            verifyToken("invalid-token");

        }).toThrow();
    });


    // TEST 4

    it("refuse un token falsifié", () => {

        const token = generateToken(userId, sessionId);

        const parts = token.split(".");

        const modifiedPayload = Buffer.from(
            JSON.stringify({
                userId: 999,
                sessionId: sessionId
            })
        ).toString("base64url");

        const fakeToken =
            `${parts[0]}.${modifiedPayload}.${parts[2]}`;

        expect(() => {

            verifyToken(fakeToken);

        }).toThrow();
    });


    // TEST 5

    it("refuse un token signé avec une mauvaise clé", () => {

        const token = jwt.sign(
            {
                userId: userId,
                sessionId: sessionId
            },
            "fake-secret-for-testing",
            {
                algorithm: "HS256",
                issuer: "codelearnway",
                audience: "codelearnway-client",
                expiresIn: 3600
            }
        );

        expect(() => {

            verifyToken(token);

        }).toThrow();
    });


    // TEST 6

    it("refuse un token expiré", () => {

        const token = createTestToken(
            {
                userId: userId,
                sessionId: sessionId
            },
            {
                expiresIn: -1
            }
        );

        expect(() => {

            verifyToken(token);

        }).toThrow();
    });


    // TEST 7

    it("refuse un token avec un mauvais issuer", () => {

        const token = createTestToken(
            {
                userId: userId,
                sessionId: sessionId
            },
            {
                issuer: "unknown-application"
            }
        );

        expect(() => {

            verifyToken(token);

        }).toThrow();
    });


    // TEST 8

    it("refuse un token avec une mauvaise audience", () => {

        const token = createTestToken(
            {
                userId: userId,
                sessionId: sessionId
            },
            {
                audience: "unknown-client"
            }
        );

        expect(() => {

            verifyToken(token);

        }).toThrow();
    });


    // TEST 9

    it("refuse un identifiant utilisateur invalide", () => {

        const token = createTestToken({
            userId: -1,
            sessionId: sessionId
        });

        expect(() => {

            verifyToken(token);

        }).toThrow();
    });


    // TEST 10

    it("refuse un identifiant de session invalide", () => {

        const token = createTestToken({
            userId: userId,
            sessionId: "invalid-session"
        });

        expect(() => {

            verifyToken(token);

        }).toThrow();
    });


    // TEST 11

    it("refuse un algorithme non autorisé", () => {

        const token = createTestToken(
            {
                userId: userId,
                sessionId: sessionId
            },
            {
                algorithm: "HS384"
            }
        );

        expect(() => {

            verifyToken(token);

        }).toThrow();
    });


    // TEST 12

    it("configure une expiration de 3600 secondes", () => {

        const token = generateToken(userId, sessionId);

        const decoded = jwt.decode(token) as jwt.JwtPayload;

        expect(decoded.exp! - decoded.iat!)
            .toBe(3600);
    });

});