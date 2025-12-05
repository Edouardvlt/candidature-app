const express = require('express');
const router = express.Router({ mergeParams: true });
const contactController = require('../controllers/contactController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.post('/', contactController.createContact);
router.get('/', contactController.getContactsByEntreprise);
router.delete('/:contactId', contactController.deleteContact);

module.exports = router;
