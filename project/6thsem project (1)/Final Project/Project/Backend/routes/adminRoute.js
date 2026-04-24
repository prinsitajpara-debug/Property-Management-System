const express = require('express');
const router = express.Router();
const { OwnerDetails, verifyDetails } = require('../controllers/adminController');


router.get('/:role', OwnerDetails);

router.post('/:id', verifyDetails);



module.exports = router;