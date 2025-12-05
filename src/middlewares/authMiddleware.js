const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        console.log(`\n Middleware d'authentification [${req.method} ${req.originalUrl}]`);

        let token = req.headers.authorization;
        const apiKey = req.headers['x-api-key'];

        if (token && token.startsWith('Bearer ')) {
            token = token.split(' ')[1];
        } else if (apiKey) {
            console.log('Utilisation de l\'en-tête x-api-key');
            token = apiKey;
        }

        if (!token) {
            console.log('Échec de l\'authentification : Aucun jeton trouvé (vérification de Authorization et x-api-key)');
            return res.status(401).json({ message: 'Authentification échouée : Token manquant' });
        }

        const secret = process.env.JWT_SECRET || 'secret_key';
        console.log(`Vérification avec une longueur de secret : ${secret.length}`);
        const decoded = jwt.verify(token, secret);
        req.user = { userId: decoded.userId };
        console.log('Succès de l\'authentification pour l\'utilisateur :', req.user.userId);
        next();
    } catch (error) {
        console.log('Échec de l\'authentification :', error.message);
        return res.status(401).json({ message: 'Authentification échouée : Token invalide' });
    }
};
