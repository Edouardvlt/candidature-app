const db = require('../database/db');

exports.createInteraction = async (req, res) => {
    try {
        const { entrepriseId } = req.params;
        const { date, type, description } = req.body;

        if (!date || !type) {
            return res.status(400).json({ message: 'La date et le type sont requis' });
        }

        const [entreprise] = await db.query('SELECT * FROM entreprises WHERE id = ? AND user_id = ?', [entrepriseId, req.user.userId]);
        if (entreprise.length === 0) {
            return res.status(404).json({ message: 'Entreprise non trouvée ou non autorisée' });
        }

        const [result] = await db.query(
            'INSERT INTO interactions (entreprise_id, date, type, description) VALUES (?, ?, ?, ?)',
            [entrepriseId, date, type, description]
        );

        res.status(201).json({ message: 'Interaction créée', interactionId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};

exports.getInteractionsByEntreprise = async (req, res) => {
    try {
        const { entrepriseId } = req.params;

        const [entreprise] = await db.query('SELECT * FROM entreprises WHERE id = ? AND user_id = ?', [entrepriseId, req.user.userId]);
        if (entreprise.length === 0) {
            return res.status(404).json({ message: 'Entreprise non trouvée ou non autorisée' });
        }

        const [interactions] = await db.query('SELECT * FROM interactions WHERE entreprise_id = ?', [entrepriseId]);
        res.json(interactions);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};
