const express = require('express');
const router = express.Router();

const userRoutes = require('./userRoutes');
const paymentRoutes = require('./paymentRoutes');
const campaignRoutes = require('./campaignRoutes');

router.use('/users', userRoutes);
router.use('/payments', paymentRoutes);
router.use('/campaigns', campaignRoutes);

module.exports = router;
