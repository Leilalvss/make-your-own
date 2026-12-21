
# CodeLearnWay — Documentation des tests

## 1. Objectif

Les tests automatisés permettent de vérifier le fonctionnement
du backend, de détecter les régressions et de contrôler
les mécanismes de sécurité de l'authentification.

## 2. Technologies utilisées

- Vitest : exécution des tests automatisés.
- Supertest : simulation des requêtes HTTP.
- PostgreSQL : tests d'intégration.
- Prisma ORM : accès aux données.
- V8 Coverage : mesure de la couverture du code.

## 3. Organisation des tests

```text
tests/
├── setup.ts
├── integration/
│   └── auth.test.ts
└── security/
    ├── authValidator.test.ts
    ├── csrf.test.ts
    ├── httpErrors.test.ts
    ├── jwt.test.ts
    ├── origin.test.ts
    ├── password.test.ts
    ├── rateLimit.test.ts
    └── rbac.test.ts
```

## 4. Environnement de test

Les tests utilisent une base PostgreSQL distincte :

codelearnway_test

Les variables d'environnement sont chargées depuis .env.test.

Le fichier tests/setup.ts vérifie :

- Le chargement du fichier .env.test.
- La présence de DATABASE_URL.
- L'utilisation de NODE_ENV=test.
- Le nom de la base de données de test.

Cette séparation réduit le risque de modification
accidentelle des données de développement.

La clé JWT de test doit être différente de celle utilisée
en développement ou en production.

## 5. Préparation de la base de test

Depuis le dossier racine du projet, démarrer PostgreSQL :

```bash
docker compose --env-file backend/.env up -d
```

Vérifier que la base codelearnway_test existe.

Si elle n'existe pas, la créer :

```bash
docker exec codelearnway-db psql -U codelearnway \
  -d postgres -c "CREATE DATABASE codelearnway_test;"
```

Depuis le dossier backend, configurer le fichier .env.test
avec les variables adaptées à l'environnement de test.

Vérifier la base ciblée avant d'appliquer les migrations :

```bash
env -u DATABASE_URL node --env-file=.env.test \
  -e 'console.log(new URL(process.env.DATABASE_URL).pathname)'
```

Le résultat attendu est :

```text
/codelearnway_test
```

Appliquer les migrations :

```bash
env -u DATABASE_URL node --env-file=.env.test \
  ./node_modules/prisma/build/index.js migrate deploy
```

Générer le client Prisma si nécessaire :

```bash
npx prisma generate
```

## 6. Commandes disponibles

Exécuter tous les tests :

```bash
npm test
```

Exécuter les tests en mode surveillance :

```bash
npm run test:watch
```

Exécuter un fichier de tests spécifique :

```bash
npx vitest run tests/integration/auth.test.ts
```

Générer le rapport de couverture :

```bash
npm run test:coverage
```

Ouvrir le rapport HTML sous Linux :

```bash
xdg-open coverage/index.html
```

## 7. Tests unitaires et tests de sécurité

Les tests vérifient notamment :

- Le hachage des mots de passe.
- La comparaison des mots de passe.
- La validation des données.
- La signature et l'expiration des JWT.
- Le rejet des JWT falsifiés.
- La génération et la validation des tokens CSRF.
- Le contrôle des rôles.
- Le contrôle des origines.
- La limitation du nombre de requêtes.
- La gestion des erreurs HTTP.
- La présence des en-têtes de sécurité.

## 8. Tests d'intégration

Les tests d'intégration utilisent l'application Express
et une véritable base PostgreSQL.

Les scénarios vérifiés comprennent :

- L'inscription d'un utilisateur.
- Le refus d'une inscription en double.
- La connexion avec des identifiants valides.
- Le refus d'un mot de passe incorrect.
- Le refus d'une adresse email inexistante.
- La création d'une session PostgreSQL.
- La configuration du cookie d'authentification.
- La récupération des informations utilisateur.
- Le refus d'un accès non authentifié.
- Le rejet d'un JWT invalide.
- Le refus d'une déconnexion sans token CSRF.
- La révocation d'une session.
- Le rejet d'un JWT après déconnexion.
- Le rejet d'une session expirée.
- La gestion de plusieurs sessions simultanées.
- La révocation de toutes les sessions.
- Le rejet des données d'inscription invalides.
- Le rejet d'un rôle ADMIN injecté.
- La vérification de la connexion PostgreSQL.
- Le refus d'une connexion sans mot de passe.

Les données de test sont identifiées par une adresse email
unique et supprimées après l'exécution de la suite.

## 9. Résultats des tests

Date du dernier rapport : 21 décembre 2026.

| Catégorie | Réussis | Total |
|-----------|---------|-------|
| Authentification et PostgreSQL | 20 | 20 |
| Validation des données | 17 | 17 |
| JWT | 12 | 12 |
| CSRF | 12 | 12 |
| Contrôle des origines | 9 | 9 |
| Erreurs HTTP et Helmet | 8 | 8 |
| RBAC | 7 | 7 |
| Mots de passe | 6 | 6 |
| Rate limiting | 2 | 2 |
| TOTAL | 93 | 93 |

Bilan :

- Fichiers de tests : 9/9.
- Tests réussis : 93.
- Tests échoués : 0.
- Temps d'exécution observé : 4,44 secondes.

## 10. Couverture du code

| Indicateur | Couverture |
|------------|------------|
| Instructions | 90,90 % |
| Branches conditionnelles | 81,13 % |
| Fonctions | 93,87 % |
| Lignes | 90,90 % |

Le code généré par Prisma et les déclarations de types
TypeScript sont exclus du calcul.

Ces résultats concernent le code actuellement mesuré,
principalement le module d'authentification.

Ils ne représentent pas la couverture de l'ensemble
des futures fonctionnalités de CodeLearnWay.

## 11. Vérifications techniques complémentaires

```bash
npm run typecheck
npm run build
npm audit
```

Résultats du 21 décembre 2026 :

- Vérification TypeScript : réussie.
- Compilation du backend : réussie.
- Audit des dépendances : 0 vulnérabilité signalée.

## 12. Interprétation des journaux

Certains tests génèrent volontairement des événements
WARN ou ERROR.

Ces événements correspondent à des scénarios de refus,
d'accès interdit ou d'erreur interne simulée.

Ils ne constituent pas un échec lorsque les assertions
du test sont validées.

## 13. Limites des tests

Les tests actuels ne garantissent pas l'absence
de vulnérabilités.

Les tests RBAC utilisent des routes de test isolées.

Les tests de rate limiting vérifient le blocage immédiat,
mais pas l'expiration des compteurs ni le fonctionnement
sur plusieurs instances du serveur.

Certains tests d'intégration partagent le même compte
et dépendent de l'ordre d'exécution.

Le nettoyage global des sessions expirées n'est pas
encore couvert par un test dédié.

Les tests frontend, les tests de bout en bout dans
un navigateur et les tests des fonctionnalités métier
devront être ajoutés progressivement.
