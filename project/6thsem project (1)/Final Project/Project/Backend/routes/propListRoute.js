const express = require('express');
const router = express.Router();
const { displayAllProp, updateprop } = require('../controllers/propertyListController');

router.get('/', displayAllProp);

router.put('/:id', updateprop);

module.exports = router;