const express = require('express');
const router = express.Router();
const { createUser, getUserHomepage } = require('../controllers/user.controller');

router.post('/', createUser);
router.get('/homepage/:store_slug', getUserHomepage);

module.exports = router;
