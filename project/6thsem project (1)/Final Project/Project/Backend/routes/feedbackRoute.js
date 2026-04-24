const express = require('express');
const { submitFeedback, getAllFeedbacks } = require('../controllers/feedbackController');

const router = express.Router();

router.post('/', submitFeedback);
router.get('/', getAllFeedbacks);

module.exports = router;
