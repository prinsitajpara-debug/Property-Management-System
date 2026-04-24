const express = require('express');
const router = express.Router();
const { createAppointment, getAppointmentsByUserEmail, getAppointmentsByOwnerEmail, confirmAppointment } = require('../controllers/appointmentController');

// Route to create a new appointment
router.post('/', createAppointment);

// Route to fetch appointments by user email
router.post('/user', getAppointmentsByUserEmail);

router.post('/owner', getAppointmentsByOwnerEmail);

router.put('/:id/:status', confirmAppointment);

module.exports = router;
