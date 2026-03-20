const Article = require('../models/');

// Créer un article (POST)
exports.createArticle = async (req, res) => {
    try {
        const { title, content, author, category, tags } = req.body;
        if (!title || !author || !content) {
            return res.status(400).json({ message: "Bad Request: Titre, contenu et auteur sont obligatoires." });
        }
        const newArticle = new Article({ title, content, author, category, tags });
        await newArticle.save();
        res.status(201).json({ message: "Création réussie", id: newArticle._id });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error", error });
    }
};

// Lire tous les articles (GET)
exports.getAllArticles = async (req, res) => {
    try {
        // Optionnel : filtrage par catégorie ou date
        const filter = {};
        if (req.query.category) filter.category = req.query.category;
        
        const articles = await Article.find(filter);
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// Lire un article unique (GET /:id)
exports.getArticleById = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) return res.status(404).json({ message: "Not Found: Article inexistant." });
        res.status(200).json(article);
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// Modifier un article (PUT /:id)
exports.updateArticle = async (req, res) => {
    try {
        const updatedArticle = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedArticle) return res.status(404).json({ message: "Not Found: Article inexistant." });
        res.status(200).json({ message: "Modification réussie", article: updatedArticle });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// Supprimer un article (DELETE /:id)
exports.deleteArticle = async (req, res) => {
    try {
        const deletedArticle = await Article.findByIdAndDelete(req.params.id);
        if (!deletedArticle) return res.status(404).json({ message: "Not Found" });
        res.status(200).json({ message: "Suppression réussie" });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// Rechercher un article (GET /search)
exports.searchArticles = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) return res.status(400).json({ message: "Bad Request: Paramètre query manquant." });
        
        const articles = await Article.find({
            $or: [
                { title: { $regex: query, $options: 'i' } },
                { content: { $regex: query, $options: 'i' } }
            ]
        });
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};