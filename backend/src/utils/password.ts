import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;

// Hache le mot de passe avant son enregistrement
export async function hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, SALT_ROUNDS);
}

// Vérifie si le mot de passe correspond au hash enregistré
export async function comparePassword(
    password: string,
    passwordHash: string
): Promise<boolean> {
    return bcrypt.compare(password, passwordHash);
}