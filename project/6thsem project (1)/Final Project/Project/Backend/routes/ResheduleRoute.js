const express = require('express');
const router = express.Router();
const { rescheduleAppointment } = require('../controllers/appointmentController')

router.put('/:appointmentId', rescheduleAppointment);

module.exports = router;
