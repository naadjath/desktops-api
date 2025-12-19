const router = require('express').Router();
const desktopController = require('../controllers/desktopController');
const auth = require('../middlewares/authMiddleware');

router.get('/', auth, desktopController.getDesktops);
router.post('/', auth, desktopController.createDesktop);

module.exports = router;

/**
 * @swagger
 * tags:
 *   name: Desktops
 *   description: Gestion des desktops
 */

/**
 * @swagger
 * /desktops:
 *   get:
 *     summary: Obtenir la liste des desktops
 *     tags: [Desktops]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Liste des desktops
 *       401:
 *         description: Token manquant ou invalide
 *
 *   post:
 *     summary: Créer un nouveau desktop
 *     tags: [Desktops]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - os
 *               - cpu
 *             properties:
 *               name:
 *                 type: string
 *               os:
 *                 type: string
 *               cpu:
 *                 type: string
 *     responses:
 *       201:
 *         description: Desktop créé
 *       401:
 *         description: Token manquant ou invalide
 */
