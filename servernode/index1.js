const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const port = 3000;

// Configuration de CORS
app.use(cors());

// Middleware
app.use(express.json());

// Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/gestion_note_eleve', { useNewUrlParser: true, useUnifiedTopology: true });

// Schéma et Modèle
const eleveSchema = new mongoose.Schema({
    nom: String,
    prenom: String,
    notes: [Number],
});

const Eleve = mongoose.model('Eleve', eleveSchema);

// Routes
app.post('/eleves', async (req, res) => {
    try {
        const { nom, prenom, notes } = req.body;
        const newEleve = new Eleve({ nom, prenom, notes });
        await newEleve.save();
        res.status(201).json({ message: 'Élève ajouté avec succès' });
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de l\'ajout de l\'élève' });
    }
});

app.get('/eleves', async (req, res) => {
    try {
        const eleves = await Eleve.find();
        res.status(200).json(eleves);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des élèves' });
    }
});

app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`);
});
