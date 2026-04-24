const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  ownerEmail: { type: String, required: true },
  userEmail: { type: String, required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  status: { type: String, required: true }
});

const Appointment = mongoose.model('Appointment', appointmentSchema);

module.exports = Appointment;
