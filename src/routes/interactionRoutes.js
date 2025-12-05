const express = require('express');
const router = express.Router({ mergeParams: true });
const interactionController = require('../controllers/interactionController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.post('/', interactionController.createInteraction);
router.get('/', interactionController.getInteractionsByEntreprise);

module.exports = router;
