import bcrypt from "bcrypt";
import { randomBytes } from "node:crypto";

const SALT_ROUNDS = 12;

// Hash fictif utilisé lorsque le compte n'existe pas.
const DUMMY_PASSWORD_HASH = bcrypt.hashSync(
    randomBytes(32).toString("hex"),
    SALT_ROUNDS
);


// HACHER UN MOT DE PASSE

export async function hashPassword(
    password: string
): Promise<string> {

    return bcrypt.hash(password, SALT_ROUNDS);
}


// COMPARER UN MOT DE PASSE

export async function comparePassword(
    password: string,
    passwordHash: string
): Promise<boolean> {

    return bcrypt.compare(password, passwordHash);
}


// COMPARAISON FICTIVE

export async function compareDummyPassword(
    password: string
): Promise<void> {

    await bcrypt.compare(
        password,
        DUMMY_PASSWORD_HASH
    );
}