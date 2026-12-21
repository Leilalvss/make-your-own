import {
    describe,
    it,
    expect
} from "vitest";

import {
    hashPassword,
    comparePassword,
    compareDummyPassword
} from "../../src/utils/password.js";


describe("Password Security", () => {

    const password = "TestPassword2026!";


    // TEST 1 : Vérifier le hachage.

    it("ne stocke pas le mot de passe en clair", async () => {

        const hash = await hashPassword(password);

        expect(hash).not.toBe(password);

        expect(hash.length).toBe(60);
    });


    // TEST 2 : Vérifier bcrypt.

    it("utilise bcrypt avec un coût de 12", async () => {

        const hash = await hashPassword(password);

        expect(hash).toMatch(/^\$2[aby]\$12\$/);
    });


    // TEST 3 : Mot de passe correct.

    it("accepte un mot de passe correct", async () => {

        const hash = await hashPassword(password);

        const result = await comparePassword(
            password,
            hash
        );

        expect(result).toBe(true);
    });


    // TEST 4 : Mot de passe incorrect.

    it("refuse un mot de passe incorrect", async () => {

        const hash = await hashPassword(password);

        const result = await comparePassword(
            "WrongPassword2026!",
            hash
        );

        expect(result).toBe(false);
    });


    // TEST 5 : Vérifier le salt aléatoire.

    it("génère deux hash différents pour un même mot de passe", async () => {

        const firstHash = await hashPassword(password);

        const secondHash = await hashPassword(password);

        expect(firstHash).not.toBe(secondHash);
    });


    // TEST 6 : Comparaison fictive.

    it("effectue une comparaison fictive sans erreur", async () => {

        await expect(
            compareDummyPassword(password)
        ).resolves.toBeUndefined();
    });

});