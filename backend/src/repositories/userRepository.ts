import { prisma } from "../config/database.js";

// Données nécessaires pour créer un utilisateur
type CreateUserInput = {
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string;
};

// Rechercher un utilisateur par son adresse email
export async function findUserByEmail(email: string) {
    return prisma.user.findUnique({
        where: {
            email: email
        }
    });
}

// Créer un nouvel utilisateur
export async function createUser(data: CreateUserInput) {
    return prisma.user.create({
        data: {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            passwordHash: data.passwordHash
        },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
            xp: true,
            level: true,
            createdAt: true,
            updatedAt: true
        }
    });
}

export async function findUserById(id: number) {

    return prisma.user.findUnique({
        where: {
            id: id
        },
        select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            role: true,
            xp: true,
            level: true,
            createdAt: true,
            updatedAt: true
        }
    });
}