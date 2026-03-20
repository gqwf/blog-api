# Blog API
Une API REST pour gérer des articles de blog.
## Installation
1. Clonez le repo.
2. Exécutez `npm install`.
3. Exécutez `node server.js`.
## Endpoints
- POST /api/articles : Créer un article
- GET /api/articles : Lire les articles
- GET /api/articles/:id : Lire un article
- PUT /api/articles/:id : Modifier
- DELETE /api/articles/:id : Supprimer
- GET /api/articles/search?query=texte : Rechercher