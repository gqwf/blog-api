const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    title: { type: String, required: true }, // Validation: Not empty
    content: { type: String, required: true },
    author: { type: String, required: true }, // Validation: Required
    category: { type: String },
    tags: [String],
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Article', articleSchema);