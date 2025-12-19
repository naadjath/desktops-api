require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const sequelize = require('./config/database');

// Déclare l'app avant tout
const app = express();

// Swagger
const swagger = require('./swagger');
swagger(app); // maintenant ça fonctionne

// Routes
const authRoutes = require('./routes/auth');
const desktopRoutes = require('./routes/desktop');

// Middlewares
app.use(cors());
app.use(express.json());

// ================= FRONTEND =================

// Servir les fichiers statiques (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'desktop-frontEnd')));

// Page d’accueil
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'desktop-frontEnd', 'index.html'));
});

// ================= API =================

app.use('/auth', authRoutes);
app.use('/desktops', desktopRoutes);

// ================= SERVER =================

const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('Base de données synchronisée avec Sequelize');
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur http://localhost:${PORT}`);
      console.log(`Swagger disponible sur http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((error) => {
    console.error('Erreur Sequelize :', error);
  });
