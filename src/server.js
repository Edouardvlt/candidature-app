require('dotenv').config();
const app = require('./app');
const port = process.env.PORT || 3000;

console.log('JWT_SECRET chargé :', !!process.env.JWT_SECRET);
console.log('Longueur de JWT_SECRET :', process.env.JWT_SECRET ? process.env.JWT_SECRET.length : 0);

app.listen(port, () => {
    console.log(`Serveur en cours d'exécution sur le port ${port}`);
});
