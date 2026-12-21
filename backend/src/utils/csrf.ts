import {
    createHmac,
    timingSafeEqual
} from "node:crypto";

import { env } from "../config/env.js";


// GÉNÉRER UN TOKEN CSRF ASSOCIÉ À UNE SESSION

export function generateCsrfToken(
    sessionId: string
): string {

    return createHmac("sha256", env.JWT_SECRET)
        .update(`codelearnway:csrf:${sessionId}`)
        .digest("hex");
}


// VÉRIFIER LE TOKEN CSRF

export function verifyCsrfToken(
    token: string,
    sessionId: string
): boolean {

    if (!/^[a-f0-9]{64}$/.test(token)) {
        return false;
    }

    const expectedToken = generateCsrfToken(sessionId);

    const receivedBuffer = Buffer.from(token, "hex");

    const expectedBuffer = Buffer.from(
        expectedToken,
        "hex"
    );

    return timingSafeEqual(
        receivedBuffer,
        expectedBuffer
    );
}