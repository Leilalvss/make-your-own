import {
    describe,
    it,
    expect
} from "vitest";

import {
    registerSchema,
    loginSchema
} from "../../src/validators/authValidator.js";


// DONNÉES DE TEST FICTIVES

const validUser = {
    firstName: "Test",
    lastName: "Student",
    email: "student@example.com",
    password: "TestPassword2026!",
    confirmPassword: "TestPassword2026!"
};


describe("Registration Validation", () => {


    // TEST 1

    it("accepte une inscription valide", () => {

        const result = registerSchema.safeParse(validUser);

        expect(result.success).toBe(true);
    });


    // TEST 2

    it("refuse un email invalide", () => {

        const result = registerSchema.safeParse({
            ...validUser,
            email: "invalid-email"
        });

        expect(result.success).toBe(false);
    });


    // TEST 3

    it("refuse un mot de passe trop court", () => {

        const result = registerSchema.safeParse({
            ...validUser,
            password: "12345678",
            confirmPassword: "12345678"
        });

        expect(result.success).toBe(false);
    });


    // TEST 4

    it("refuse deux mots de passe différents", () => {

        const result = registerSchema.safeParse({
            ...validUser,
            confirmPassword: "DifferentPassword2026!"
        });

        expect(result.success).toBe(false);
    });


    // TEST 5

    it("refuse un mot de passe dépassant 72 octets", () => {

        const longPassword = "a".repeat(73);

        const result = registerSchema.safeParse({
            ...validUser,
            password: longPassword,
            confirmPassword: longPassword
        });

        expect(result.success).toBe(false);
    });


    // TEST 6

    it("refuse un prénom vide", () => {

        const result = registerSchema.safeParse({
            ...validUser,
            firstName: ""
        });

        expect(result.success).toBe(false);
    });


    // TEST 7

    it("refuse un nom vide", () => {

        const result = registerSchema.safeParse({
            ...validUser,
            lastName: ""
        });

        expect(result.success).toBe(false);
    });


    // TEST 8

    it("refuse une tentative d'inscription en ADMIN", () => {

        const result = registerSchema.safeParse({
            ...validUser,
            role: "ADMIN"
        });

        expect(result.success).toBe(false);
    });


    // TEST 9

    it("refuse une tentative de modification des XP", () => {

        const result = registerSchema.safeParse({
            ...validUser,
            xp: 999999
        });

        expect(result.success).toBe(false);
    });


    // TEST 10

    it("refuse une tentative de modification du niveau", () => {

        const result = registerSchema.safeParse({
            ...validUser,
            level: 999
        });

        expect(result.success).toBe(false);
    });


    // TEST 11

    it("normalise les adresses email", () => {

        const result = registerSchema.parse({
            ...validUser,
            email: "  STUDENT@EXAMPLE.COM  "
        });

        expect(result.email).toBe("student@example.com");
    });


    // TEST 12

    it("refuse un mot de passe Unicode dépassant 72 octets", () => {

        const unicodePassword = "é".repeat(37);

        const result = registerSchema.safeParse({
            ...validUser,
            password: unicodePassword,
            confirmPassword: unicodePassword
        });

        expect(result.success).toBe(false);
    });

});


// TESTS DE CONNEXION

describe("Login Validation", () => {


    // TEST 13

    it("accepte des données de connexion valides", () => {

        const result = loginSchema.safeParse({
            email: validUser.email,
            password: validUser.password
        });

        expect(result.success).toBe(true);
    });


    // TEST 14

    it("refuse un mot de passe vide", () => {

        const result = loginSchema.safeParse({
            email: validUser.email,
            password: ""
        });

        expect(result.success).toBe(false);
    });


    // TEST 15

    it("refuse un email invalide", () => {

        const result = loginSchema.safeParse({
            email: "invalid-email",
            password: validUser.password
        });

        expect(result.success).toBe(false);
    });


    // TEST 16

    it("refuse un champ role injecté", () => {

        const result = loginSchema.safeParse({
            email: validUser.email,
            password: validUser.password,
            role: "ADMIN"
        });

        expect(result.success).toBe(false);
    });


    // TEST 17

    it("reste compatible avec les anciens mots de passe", () => {

        const result = loginSchema.safeParse({
            email: validUser.email,
            password: "OldPass1"
        });

        expect(result.success).toBe(true);
    });

});