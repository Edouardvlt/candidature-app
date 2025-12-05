const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const entrepriseRoutes = require('./entrepriseRoutes');
const contactRoutes = require('./contactRoutes');
const interactionRoutes = require('./interactionRoutes');

router.use('/auth', authRoutes);
router.use('/entreprises', entrepriseRoutes);
router.use('/entreprises/:entrepriseId/contacts', contactRoutes);
router.use('/entreprises/:entrepriseId/interactions', interactionRoutes);

router.use('/companies', entrepriseRoutes);
router.use('/companies/:entrepriseId/contacts', contactRoutes);
router.use('/companies/:entrepriseId/interactions', interactionRoutes);

router.use('/', authRoutes);

module.exports = router;
