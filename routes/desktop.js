const router = require('express').Router();
const desktopController = require('../controllers/desktopController');
const auth = require('../middlewares/authMiddleware');

router.get('/', auth, desktopController.getDesktops);
router.post('/', auth, desktopController.createDesktop);

module.exports = router;
