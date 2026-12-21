import { prisma } from "../config/database.js";


// CRÉER UNE SESSION

export async function createSession(
    userId: number,
    expiresAt: Date
) {
    return prisma.session.create({
        data: {
            userId: userId,
            expiresAt: expiresAt
        }
    });
}


// RECHERCHER UNE SESSION

export async function findSessionById(id: string) {

    return prisma.session.findUnique({
        where: {
            id: id
        }
    });
}


// RÉVOQUER UNE SESSION

export async function revokeSession(
    id: string,
    userId: number
) {
    return prisma.session.updateMany({
        where: {
            id: id,
            userId: userId,
            revokedAt: null
        },
        data: {
            revokedAt: new Date()
        }
    });
}


// RÉVOQUER TOUTES LES SESSIONS D'UN UTILISATEUR

export async function revokeAllUserSessions(userId: number) {

    return prisma.session.updateMany({
        where: {
            userId: userId,
            revokedAt: null
        },
        data: {
            revokedAt: new Date()
        }
    });
}


// SUPPRIMER LES SESSIONS EXPIRÉES

export async function deleteExpiredSessions() {

    return prisma.session.deleteMany({
        where: {
            expiresAt: {
                lte: new Date()
            }
        }
    });
}