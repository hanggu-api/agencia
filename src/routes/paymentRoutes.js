const express = require('express');
const router = express.Router();
const { subscribePlan } = require('../controllers/payment.controller');

router.post('/subscribe', subscribePlan);

module.exports = router;
