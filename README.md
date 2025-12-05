# ApplyTrack API

API REST complète pour le suivi des candidatures (Entreprises, Contacts, Interactions).

(ReadMe réalisé à l'aide de l'IA)

## Installation

1. Cloner le projet.
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Configurer la base de données :
   - Créer une base de données MySQL (ex: `candidatures`).
   - Importer le fichier `schema.sql` dans votre base de données.
   - Créer un fichier `.env` à la racine du projet avec les variables suivantes :
     ```env
     DB_HOST=localhost
     DB_USER=root
     DB_PASSWORD=
     DB_NAME=candidatures
     JWT_SECRET=votre_secret_jwt
     PORT=3000
     ```

## Démarrage

```bash
npm start
```

Le serveur démarrera sur `http://localhost:3000`.

## Endpoints

### Authentification

- `POST /api/auth/register` : Inscription
  - Body: `{ "username": "user", "password": "password" }`
- `POST /api/auth/login` : Connexion
  - Body: `{ "username": "user", "password": "password" }`
  - Response: `{ "token": "jwt_token" }`

### Entreprises

- `GET /api/entreprises` : Liste des entreprises
- `POST /api/entreprises` : Créer une entreprise
  - Body: `{ "name": "Google", "address": "Rue de la Paix", "city": "Paris", "postal_code": "75000" }`
- `GET /api/entreprises/:id` : Détails d'une entreprise
- `PUT /api/entreprises/:id` : Modifier une entreprise
- `DELETE /api/entreprises/:id` : Supprimer une entreprise

### Contacts

- `GET /api/entreprises/:entrepriseId/contacts` : Liste des contacts d'une entreprise
- `POST /api/entreprises/:entrepriseId/contacts` : Ajouter un contact
  - Body: `{ "first_name": "John", "last_name": "Doe", "job_title": "RH", "email": "john@example.com", "phone": "0123456789" }`
- `DELETE /api/entreprises/:entrepriseId/contacts/:contactId` : Supprimer un contact

### Interactions

- `GET /api/entreprises/:entrepriseId/interactions` : Liste des interactions
- `POST /api/entreprises/:entrepriseId/interactions` : Ajouter une interaction
  - Body: `{ "date": "2023-10-27 10:00:00", "type": "call", "description": "Entretien téléphonique" }`

## Tests

Vous pouvez utiliser Postman ou Thunder Client pour tester les routes.
Un script de test basique est également disponible :
```bash
node test_api.js
```
