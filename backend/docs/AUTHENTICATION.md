
# CodeLearnWay — Documentation de l'authentification

## 1. Présentation

Le module d'authentification de CodeLearnWay permet aux
utilisateurs de créer un compte, de se connecter, de consulter
leurs informations et de se déconnecter de manière sécurisée.

Il repose sur une API REST développée avec Node.js, Express
et TypeScript, ainsi qu'une base PostgreSQL utilisant Prisma ORM.

## 2. Technologies utilisées

- Node.js
- Express
- TypeScript
- PostgreSQL
- Prisma ORM
- JSON Web Token (JWT)
- bcrypt
- Zod
- cookie-parser
- Helmet
- express-rate-limit
- Vitest
- Supertest

## 3. Architecture

Le backend utilise une architecture en couches afin de séparer
les responsabilités et de faciliter la maintenance.

### Routes

Les routes définissent les endpoints de l'API et les middlewares
nécessaires à leur protection.

Fichier principal : src/routes/authRoutes.ts

### Controllers

Les controllers réceptionnent les requêtes HTTP, appellent
les services et retournent les réponses au client.

Fichier principal : src/controllers/authController.ts

### Services

Les services contiennent la logique métier de l'authentification
et de la gestion des sessions.

- src/services/authService.ts
- src/services/sessionService.ts

### Repositories

Les repositories centralisent les opérations réalisées
dans la base de données.

- src/repositories/userRepository.ts
- src/repositories/sessionRepository.ts

### Middlewares

Les middlewares assurent la validation et la sécurisation
des requêtes avant leur traitement.

### Utils

Les utilitaires regroupent les fonctions réutilisables,
notamment le hachage des mots de passe, les JWT,
les tokens CSRF et la journalisation.

## 4. Endpoints disponibles

| Méthode | Endpoint | Authentification | CSRF |
|---------|----------|-----------------|------|
| POST | /api/auth/register | Non | Non |
| POST | /api/auth/login | Non | Non |
| GET | /api/auth/me | Oui | Non |
| POST | /api/auth/logout | Oui | Oui |
| POST | /api/auth/logout-all | Oui | Oui |

Les requêtes POST doivent provenir de l'origine autorisée.

## 5. Inscription

Endpoint : POST /api/auth/register

Exemple de données :

```json
{
    "firstName": "Test",
    "lastName": "Student",
    "email": "student@example.com",
    "password": "ExamplePassword2026!",
    "confirmPassword": "ExamplePassword2026!"
}
```

Processus :

1. Validation des données avec Zod.
2. Normalisation de l'adresse email.
3. Vérification de l'unicité de l'adresse email.
4. Hachage du mot de passe avec bcrypt.
5. Création de l'utilisateur dans PostgreSQL.
6. Attribution automatique du rôle STUDENT.
7. Initialisation des XP à 0 et du niveau à 1.
8. Retour d'une réponse HTTP 201.

Le mot de passe et son hash ne sont jamais retournés au client.

L'inscription ne connecte pas automatiquement l'utilisateur.

## 6. Connexion

Endpoint : POST /api/auth/login

Exemple de données :

```json
{
    "email": "student@example.com",
    "password": "ExamplePassword2026!"
}
```

Processus :

1. Validation des identifiants.
2. Recherche de l'utilisateur dans PostgreSQL.
3. Comparaison du mot de passe avec son hash.
4. Création d'une session dans PostgreSQL.
5. Génération d'un JWT signé.
6. Transmission du JWT dans un cookie HttpOnly.
7. Génération d'un token CSRF associé à la session.
8. Retour des informations publiques de l'utilisateur.

La réponse contient le token CSRF dans la propriété csrfToken.

## 7. Authentification des requêtes

Le middleware d'authentification réalise les vérifications
suivantes :

1. Présence du cookie d'authentification.
2. Validité de la signature du JWT.
3. Validité de sa date d'expiration.
4. Existence de la session dans PostgreSQL.
5. Correspondance entre la session et l'utilisateur.
6. Absence de révocation de la session.
7. Vérification de la date d'expiration de la session.
8. Récupération du rôle actuel de l'utilisateur.

Si les vérifications réussissent, les informations nécessaires
sont ajoutées à req.user.

## 8. Gestion des sessions

Chaque connexion crée une session indépendante.

Le modèle Session contient :

- id : identifiant UUID.
- userId : identifiant de l'utilisateur.
- createdAt : date de création.
- expiresAt : date d'expiration.
- revokedAt : date de révocation éventuelle.

Les JWT et les sessions ont une durée de validité d'une heure.

Un utilisateur peut posséder plusieurs sessions simultanément.

## 9. Déconnexion

### Déconnexion simple

POST /api/auth/logout

La session actuelle est révoquée dans PostgreSQL et le cookie
d'authentification est supprimé du navigateur.

Un ancien JWT associé à cette session ne peut plus être utilisé
pour accéder aux routes protégées.

### Déconnexion globale

POST /api/auth/logout-all

Toutes les sessions actives de l'utilisateur sont révoquées.

Cette fonctionnalité permet de déconnecter l'utilisateur
de l'ensemble de ses appareils.

## 10. Gestion des rôles

Deux rôles sont actuellement définis :

- STUDENT : utilisateur étudiant.
- ADMIN : administrateur.

Le middleware roleMiddleware vérifie que l'utilisateur possède
les permissions nécessaires pour accéder à une route.

Le rôle est récupéré depuis PostgreSQL et n'est pas déterminé
par les données envoyées par le client.

## 11. Intégration frontend

Les requêtes frontend doivent utiliser credentials: "include"
afin de permettre la transmission des cookies.

Exemple de connexion :

```typescript
const response = await fetch(
    "http://localhost:3000/api/auth/login",
    {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    }
);

const result = await response.json();
```

Le frontend doit récupérer result.csrfToken après la connexion
ou après un appel authentifié à /api/auth/me.

Les requêtes protégées modifiant des données doivent transmettre
ce token dans l'en-tête X-CSRF-Token.

Exemple de déconnexion :

```typescript
await fetch(
    "http://localhost:3000/api/auth/logout",
    {
        method: "POST",
        credentials: "include",
        headers: {
            "X-CSRF-Token": csrfToken
        }
    }
);
```

Le JWT ne doit pas être stocké dans localStorage.

## 12. Codes HTTP principaux

| Code | Signification |
|------|---------------|
| 200 | Requête réussie |
| 201 | Utilisateur créé |
| 400 | Données invalides |
| 401 | Authentification invalide ou absente |
| 403 | Accès interdit |
| 404 | Ressource introuvable |
| 409 | Conflit de données |
| 413 | Requête trop volumineuse |
| 415 | Format non pris en charge |
| 429 | Trop de requêtes |
| 500 | Erreur interne |

## 13. État du module

L'authentification backend est implémentée et testée.

L'intégration complète avec les interfaces frontend,
la récupération des mots de passe et les fonctionnalités
de gestion du profil restent à finaliser.
