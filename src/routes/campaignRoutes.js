const express = require('express');
const router = express.Router();
const { createNewCampaign } = require('../controllers/campaign.controller');

router.post('/', createNewCampaign);

module.exports = router;
