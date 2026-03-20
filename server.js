const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const articleRoutes = require('./routes/articleRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/articles', articleRoutes);

// MongoDB Connection (You will need to replace the string below with a real MongoDB Atlas URI)
mongoose.connect('mongodb://localhost:27017/blogDB') 
    .then(() => console.log('Connecté à MongoDB'))
    .catch((err) => console.log('Erreur de connexion:', err));

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur en ligne sur le port ${PORT}`);
});