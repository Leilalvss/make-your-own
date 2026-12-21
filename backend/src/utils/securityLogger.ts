type SecurityLevel = "INFO" | "WARN" | "ERROR";

type SecurityEvent =
    | "REGISTER_SUCCESS"
    | "LOGIN_SUCCESS"
    | "LOGIN_FAILED"
    | "LOGOUT_SUCCESS"
    | "LOGOUT_ALL_SUCCESS"
    | "INVALID_TOKEN"
    | "INVALID_SESSION"
    | "ACCESS_DENIED"
    | "INVALID_CSRF_TOKEN"
    | "INVALID_ORIGIN"
    | "RATE_LIMIT_EXCEEDED"
    | "INTERNAL_ERROR";

interface SecurityDetails {
    userId?: number;
    statusCode?: number;
}


// JOURNALISER UN ÉVÉNEMENT DE SÉCURITÉ

export function logSecurityEvent(
    level: SecurityLevel,
    event: SecurityEvent,
    details: SecurityDetails = {}
): void {

    const log = JSON.stringify({
        timestamp: new Date().toISOString(),
        level: level,
        event: event,
        userId: details.userId,
        statusCode: details.statusCode
    });

    switch (level) {

        case "INFO":
            console.info(log);
            break;

        case "WARN":
            console.warn(log);
            break;

        case "ERROR":
            console.error(log);
            break;
    }
}