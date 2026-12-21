
# CodeLearnWay — Documentation de sécurité

## 1. Objectif

Cette documentation présente les mécanismes de sécurité
implémentés dans le backend de CodeLearnWay.

L'objectif est de protéger les comptes utilisateurs,
les données personnelles, les sessions et les ressources
de l'application.

## 2. Sécurité des mots de passe

Les mots de passe sont hachés avec bcrypt avant leur
enregistrement dans PostgreSQL.

Configuration :

- Algorithme : bcrypt.
- Facteur de coût : 12.
- Longueur minimale à l'inscription : 15 caractères.
- Longueur maximale : 72 octets UTF-8.
- Confirmation du mot de passe obligatoire.

bcrypt génère un sel pour chaque hachage.

Deux utilisateurs possédant le même mot de passe peuvent
donc avoir des hashes différents.

Les mots de passe ne sont jamais enregistrés en clair.

Une comparaison fictive avec bcrypt est réalisée lorsque
l'adresse email n'existe pas, afin de réduire les différences
de temps de réponse pendant la connexion.

Cette protection ne garantit pas une égalité parfaite
des temps de réponse.

## 3. Sécurité des JWT

Les JSON Web Tokens utilisent l'algorithme HS256.

Configuration :

- Durée de validité : 3600 secondes.
- Issuer : codelearnway.
- Audience : codelearnway-client.
- Clé secrète stockée dans les variables d'environnement.

Le JWT contient notamment :

- userId
- sessionId
- iat
- exp
- iss
- aud

Le middleware vérifie la signature, l'algorithme,
l'émetteur, l'audience et l'expiration du token.

Le JWT est signé et non chiffré. Il ne doit donc contenir
aucune information confidentielle.

## 4. Sécurité des cookies

Le cookie d'authentification se nomme codelearnway_token.

Configuration :

- HttpOnly : true.
- SameSite : Strict.
- Secure : true en production.
- Path : /.
- Max-Age : 3600 secondes.

HttpOnly empêche la lecture directe du cookie par JavaScript.

SameSite Strict limite l'envoi du cookie dans les requêtes
provenant d'un autre site.

Secure impose une transmission sécurisée via HTTPS
dans l'environnement de production.

Ces protections réduisent les risques mais ne remplacent
pas les autres mesures de prévention contre les attaques XSS.

## 5. Révocation des sessions

Les sessions sont enregistrées dans PostgreSQL.

Chaque requête authentifiée vérifie que la session :

- Existe.
- Appartient à l'utilisateur concerné.
- N'est pas expirée.
- N'est pas révoquée.

Cette architecture permet d'invalider un JWT avant sa date
d'expiration en révoquant la session correspondante.

## 6. Protection CSRF

Les routes authentifiées modifiant des données utilisent
un token CSRF associé à la session.

Le token est généré avec HMAC-SHA256 à partir de la clé
secrète du serveur et de l'identifiant de session.

Le frontend transmet le token dans X-CSRF-Token.

La comparaison utilise timingSafeEqual afin de limiter
les attaques basées sur le temps de comparaison.

Les méthodes GET, HEAD et OPTIONS ne nécessitent pas
de token CSRF.

Ces méthodes ne doivent pas être utilisées pour modifier
les données métier.

Un token absent ou invalide entraîne une réponse HTTP 403.

## 7. Contrôle des origines et CORS

L'origine frontend autorisée est définie par CLIENT_URL.

Les requêtes modifiant des données doivent présenter
une origine correspondant à cette configuration.

Les origines absentes, étrangères ou nulles sont refusées
pour les méthodes concernées.

CORS autorise les échanges avec le frontend configuré
et la transmission des cookies.

CORS ne constitue pas un mécanisme d'authentification.

## 8. Contrôle des accès RBAC

RBAC signifie Role-Based Access Control.

Les permissions reposent sur les rôles STUDENT et ADMIN.

Le rôle est récupéré depuis la base de données à chaque
requête authentifiée.

Le client ne peut pas attribuer lui-même son rôle.

Une requête non authentifiée reçoit une réponse HTTP 401.

Un utilisateur authentifié sans les permissions nécessaires
reçoit une réponse HTTP 403.

Les futures routes administratives devront appliquer
les middlewares d'authentification et de contrôle des rôles.

## 9. Protection contre les tentatives répétées

Le backend utilise express-rate-limit.

### Connexion

- 10 tentatives échouées par adresse IP.
- Fenêtre de 15 minutes.
- Les requêtes réussies ne sont pas comptabilisées.

### Inscription

- 5 tentatives par adresse IP.
- Fenêtre d'une heure.

Une limite dépassée entraîne une réponse HTTP 429.

Les compteurs sont actuellement stockés en mémoire.

## 10. Validation des données

Zod est utilisé pour contrôler les données reçues.

Les schémas vérifient notamment :

- Les champs obligatoires.
- Le format des adresses email.
- La longueur des mots de passe.
- La confirmation du mot de passe.
- Les champs non autorisés.

Les propriétés sensibles comme role, xp et level ne peuvent
pas être imposées lors de l'inscription.

Les données invalides entraînent une réponse HTTP 400.

## 11. Protection contre les injections SQL

Prisma ORM est utilisé pour communiquer avec PostgreSQL.

Les opérations standards de Prisma utilisent des requêtes
paramétrées, réduisant les risques d'injection SQL.

Les futures requêtes SQL personnalisées devront également
utiliser des paramètres et éviter la concaténation directe
de données fournies par les utilisateurs.

## 12. En-têtes HTTP de sécurité

Helmet configure plusieurs en-têtes HTTP de sécurité.

Notamment :

- Content-Security-Policy.
- X-Content-Type-Options.
- X-Frame-Options.
- Referrer-Policy.

L'en-tête X-Powered-By est désactivé afin de limiter
la divulgation d'informations techniques.

## 13. Limitation de la taille des requêtes

La taille maximale des requêtes JSON est limitée à 100 Ko.

Une requête dépassant cette limite reçoit une réponse HTTP 413.

Un JSON mal formé reçoit une réponse HTTP 400.

## 14. Gestion sécurisée des erreurs

Les erreurs sont centralisées dans errorMiddleware.

Les erreurs internes ne retournent pas :

- Les traces d'exécution.
- Les informations confidentielles.
- Les détails techniques des exceptions.

Une erreur interne non prévue entraîne une réponse HTTP 500
avec un message générique.

## 15. Journalisation de sécurité

Les événements de sécurité sont journalisés au format JSON.

Niveaux disponibles :

- INFO
- WARN
- ERROR

Exemples d'événements :

- REGISTER_SUCCESS
- LOGIN_SUCCESS
- LOGIN_FAILED
- LOGOUT_SUCCESS
- LOGOUT_ALL_SUCCESS
- INVALID_TOKEN
- INVALID_SESSION
- ACCESS_DENIED
- INVALID_CSRF_TOKEN
- INVALID_ORIGIN
- RATE_LIMIT_EXCEEDED
- INTERNAL_ERROR

Les journaux peuvent contenir :

- La date de l'événement.
- Le niveau de journalisation.
- Le type d'événement.
- L'identifiant utilisateur si disponible.
- Le code HTTP.

Les mots de passe, JWT et tokens CSRF ne doivent jamais
être enregistrés dans les journaux.

## 16. Protection des secrets

Les informations sensibles sont stockées dans des fichiers
d'environnement locaux.

Les fichiers suivants sont exclus de Git :

- .env
- .env.test

Les dossiers node_modules, dist et coverage sont également
exclus du dépôt.

Le fichier .env.example sert de modèle de configuration
et ne doit contenir aucun véritable secret.

## 17. Audit des dépendances

La commande suivante permet de rechercher les vulnérabilités
connues dans les dépendances du backend :

```bash
npm audit
```

Résultat du dernier contrôle du 21 décembre 2026 :

0 vulnérabilité signalée.

Ce résultat ne garantit pas l'absence de vulnérabilités
dans le code de l'application.

## 18. Limites actuelles et améliorations futures

Les éléments suivants devront être traités ou vérifiés
avant une mise en production complète :

- Configuration HTTPS.
- Configuration sécurisée du reverse proxy.
- Stockage partagé des compteurs de rate limiting si plusieurs
  instances du serveur sont utilisées.
- Planification du nettoyage des sessions expirées.
- Révocation des sessions lors du changement de mot de passe.
- Récupération sécurisée des mots de passe.
- Gestion de la rotation des clés secrètes.
- Centralisation et politique de conservation des journaux.
- Tests de sécurité dans un véritable navigateur.
- Tests des futures routes administratives.
- Vérification de la sécurité des fonctionnalités métier.

L'inscription indique actuellement si une adresse email
est déjà utilisée, ce qui permet une énumération des comptes.

Les sessions ne disposent pas de mécanisme de renouvellement
automatique par refresh token.

La sécurité doit être maintenue pendant tout le cycle
de développement de l'application.
