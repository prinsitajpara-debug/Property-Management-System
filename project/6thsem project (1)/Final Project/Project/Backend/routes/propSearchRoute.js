const express = require('express');
const router = express.Router();
const { searchProperties } = require('../controllers/searchController');

router.post('/', searchProperties);

module.exports = router;