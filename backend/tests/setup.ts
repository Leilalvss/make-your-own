import dotenv from "dotenv";


// CHARGER L'ENVIRONNEMENT DE TEST

const result = dotenv.config({

    path: ".env.test",

    override: true
});


// VÉRIFIER LE FICHIER

if (result.error) {

    throw new Error(
        "Impossible de charger le fichier .env.test."
    );
}


// VÉRIFIER L'ENVIRONNEMENT

if (process.env.NODE_ENV !== "test") {

    throw new Error(
        "Les tests doivent utiliser NODE_ENV=test."
    );
}


// PROTÉGER LA BASE DE DÉVELOPPEMENT

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {

    throw new Error(
        "DATABASE_URL est manquante."
    );
}

const databaseName = new URL(databaseUrl).pathname;

if (databaseName !== "/codelearnway_test") {

    throw new Error(
        "Les tests doivent utiliser codelearnway_test."
    );
}