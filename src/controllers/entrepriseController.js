const db = require('../database/db');

exports.createEntreprise = async (req, res) => {
    try {
        console.log('Corps de la requête reçu :', req.body);
        const { name, address, city, postal_code, postalCode, zipCode } = req.body;
        const finalPostalCode = postal_code || postalCode || zipCode;

        if (!name) {
            return res.status(400).json({ message: 'Le nom de l\'entreprise est requis' });
        }

        const [result] = await db.query(
            'INSERT INTO entreprises (name, address, city, postal_code, user_id) VALUES (?, ?, ?, ?, ?)',
            [name, address, city, finalPostalCode, req.user.userId]
        );

        res.status(201).json({ message: 'Entreprise créée', entrepriseId: result.insertId });
    } catch (error) {
        console.error('Erreur lors de la création de l\'entreprise :', error);
        res.status(500).json({ message: 'Erreur interne du serveur', error: error.message });
    }
};

exports.getAllEntreprises = async (req, res) => {
    try {
        const [entreprises] = await db.query('SELECT * FROM entreprises WHERE user_id = ?', [req.user.userId]);

        for (const entreprise of entreprises) {
            const [interactions] = await db.query('SELECT * FROM interactions WHERE entreprise_id = ? ORDER BY date DESC', [entreprise.id]);
            entreprise.interactions = interactions;
        }

        res.json(entreprises);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};

exports.getEntrepriseById = async (req, res) => {
    try {
        const [entreprises] = await db.query('SELECT * FROM entreprises WHERE id = ? AND user_id = ?', [req.params.id, req.user.userId]);
        if (entreprises.length === 0) {
            return res.status(404).json({ message: 'Entreprise non trouvée' });
        }
        res.json(entreprises[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};

exports.updateEntreprise = async (req, res) => {
    try {
        const { name, address, city, postal_code } = req.body;
        const [result] = await db.query(
            'UPDATE entreprises SET name = ?, address = ?, city = ?, postal_code = ? WHERE id = ? AND user_id = ?',
            [name, address, city, postal_code, req.params.id, req.user.userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Entreprise non trouvée ou non autorisée' });
        }

        res.json({ message: 'Entreprise mise à jour avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};

exports.deleteEntreprise = async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM entreprises WHERE id = ? AND user_id = ?', [req.params.id, req.user.userId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Entreprise non trouvée ou non autorisée' });
        }

        res.json({ message: 'Entreprise supprimée avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};
