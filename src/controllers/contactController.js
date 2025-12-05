const db = require('../database/db');

exports.createContact = async (req, res) => {
    try {
        const { entrepriseId } = req.params;
        const { first_name, last_name, job_title, email, phone } = req.body;

        if (!first_name || !last_name) {
            return res.status(400).json({ message: 'Le prénom et le nom sont requis' });
        }

        const [entreprise] = await db.query('SELECT * FROM entreprises WHERE id = ? AND user_id = ?', [entrepriseId, req.user.userId]);
        if (entreprise.length === 0) {
            return res.status(404).json({ message: 'Entreprise non trouvée ou non autorisée' });
        }

        const [result] = await db.query(
            'INSERT INTO contacts (entreprise_id, first_name, last_name, job_title, email, phone) VALUES (?, ?, ?, ?, ?, ?)',
            [entrepriseId, first_name, last_name, job_title, email, phone]
        );

        res.status(201).json({ message: 'Contact créé', contactId: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};

exports.getContactsByEntreprise = async (req, res) => {
    try {
        const { entrepriseId } = req.params;

        const [entreprise] = await db.query('SELECT * FROM entreprises WHERE id = ? AND user_id = ?', [entrepriseId, req.user.userId]);
        if (entreprise.length === 0) {
            return res.status(404).json({ message: 'Entreprise non trouvée ou non autorisée' });
        }

        const [contacts] = await db.query('SELECT * FROM contacts WHERE entreprise_id = ?', [entrepriseId]);
        res.json(contacts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};

exports.deleteContact = async (req, res) => {
    try {
        const { entrepriseId, contactId } = req.params;

        const [entreprise] = await db.query('SELECT * FROM entreprises WHERE id = ? AND user_id = ?', [entrepriseId, req.user.userId]);
        if (entreprise.length === 0) {
            return res.status(404).json({ message: 'Entreprise non trouvée ou non autorisée' });
        }

        const [result] = await db.query('DELETE FROM contacts WHERE id = ? AND entreprise_id = ?', [contactId, entrepriseId]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Contact non trouvé' });
        }

        res.json({ message: 'Contact supprimé avec succès' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};
