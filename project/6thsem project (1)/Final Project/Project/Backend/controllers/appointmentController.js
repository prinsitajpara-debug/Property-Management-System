const Appointment = require('../models/appointmentModel');

const createAppointment = async (req, res) => {
  try {
    const { ownerEmail, userEmail, date, timeSlot } = req.body;
    const status = 'pending'
    const appointment = new Appointment({ ownerEmail, userEmail, date, timeSlot, status });
    await appointment.save();
    res.status(201).json(appointment);
  } catch (err) {
    console.error('Error creating appointment:', err);
    res.status(500).json({ error: 'Error creating appointment' });
  }
};

const getAppointmentsByUserEmail = async (req, res) => {
  const { email } = req.body;

  try {
    const appointments = await Appointment.find({ userEmail: email });
    res.status(200).json(appointments);
  } catch (error) {
    res.status(400).json({ error: 'Error fetching appointments' });
  }
};

const getAppointmentsByOwnerEmail = async (req, res) => {
  const { email } = req.body;

  try {
    const appointments = await Appointment.find({ ownerEmail: email });
    res.status(200).json(appointments);
  } catch (error) {
    res.status(400).json({ error: 'Error fetching appointments' });
  }
};

const confirmAppointment = async (req, res) => {
  const { id, status } = req.params;

  try {
    const appointment = await Appointment.findByIdAndUpdate(id, { status: status }, { new: true });
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }
    res.status(200).json(appointment);
  } catch (error) {
    res.status(400).json({ error: 'Error confirming appointment' });
  }
};

const rescheduleAppointment = async (req, res) => {
  const { appointmentId } = req.params;
  const { date, timeSlot } = req.body;

  try {
    // Check if appointment exists
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found.' });
    }

    // Update appointment details
    appointment.date = date;
    appointment.timeSlot = timeSlot;

    // Save updated appointment
    await appointment.save();

    res.status(200).json(appointment); // Send updated appointment details as response
  } catch (err) {
    console.error('Error rescheduling appointment:', err);
    res.status(500).json({ error: 'Error rescheduling appointment.' });
  }
};

module.exports = {
  createAppointment,
  getAppointmentsByUserEmail,
  getAppointmentsByOwnerEmail,
  confirmAppointment,
  rescheduleAppointment
};