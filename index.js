require('dotenv').config({ path: '.env.local' });

const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

// Import des routes
const authRoutes = require('./routes/auth');
const desktopRoutes = require('./routes/desktop');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Route de test
app.get('/', (req, res) => {
  res.send('Bienvenue sur mon API Desktop');
});

// Routes API
app.use('/auth', authRoutes);
app.use('/desktops', desktopRoutes);

// Synchronisation Sequelize + lancement serveur
const PORT = process.env.PORT || 3000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('Base de données synchronisée avec Sequelize');
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Erreur Sequelize :', error);
  });
