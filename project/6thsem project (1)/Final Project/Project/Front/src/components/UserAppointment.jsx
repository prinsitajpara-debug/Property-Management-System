import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState('');
  const [showRescheduleForm, setShowRescheduleForm] = useState(false);
  const [rescheduleAppointmentId, setRescheduleAppointmentId] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newTimeSlot, setNewTimeSlot] = useState('');

  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
      fetchAppointments(userEmail);
    } else {
      setError('User email not found in local storage.');
    }
  }, []);

  const fetchAppointments = async (email) => {
    try {
      const response = await axios.post('http://localhost:5000/appointment/user', { email });
      setAppointments(response.data);
    } catch (err) {
      setError('Error fetching appointments');
      console.error('Error fetching appointments:', err);
    }
  };

  const handleDelete = async (appointmentId) => {
    try {
      await axios.put(`http://localhost:5000/appointment/${appointmentId}/cancelled`);
      // Refresh appointments after update
      fetchAppointments(localStorage.getItem('userEmail'));
    } catch (err) {
      console.error('Error cancelling appointment:', err);
    }
  };

  const handleReschedule = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:5000/appointments/${rescheduleAppointmentId}`, {
        date: newDate,
        timeSlot: newTimeSlot
      });
      // Close the reschedule form and refresh appointments
      setShowRescheduleForm(false);
      fetchAppointments(localStorage.getItem('userEmail'));
      console.log('Appointment rescheduled:', response.data);
    } catch (err) {
      console.error('Error rescheduling appointment:', err);
    }
  };

  const openRescheduleForm = (appointmentId) => {
    setRescheduleAppointmentId(appointmentId);
    setShowRescheduleForm(true);
  };

  const closeRescheduleForm = () => {
    setShowRescheduleForm(false);
    setNewDate('');
    setNewTimeSlot('');
  };

  const pendingAppointments = appointments.filter(appointment => appointment.status === 'pending');
  const confirmedAppointments = appointments.filter(appointment => appointment.status === 'confirmed');
  const cancelledAppointments = appointments.filter(appointment => appointment.status === 'cancelled');

  // Function to get the minimum allowed date (tomorrow's date)
  const getMinDate = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0]; // Return in 'yyyy-mm-dd' format
  };

  // Function to get the maximum allowed date (1 month from today)
  const getMaxDate = () => {
    const today = new Date();
    const maxDate = new Date(today);
    maxDate.setMonth(maxDate.getMonth() + 1);
    return maxDate.toISOString().split('T')[0]; // Return in 'yyyy-mm-dd' format
  };

  return (
    <div>
      <h1>Your Appointments</h1>
      {error && <div>{error}</div>}

      {/* Reschedule Form */}
      {showRescheduleForm && (
        <div>
          <h2>Reschedule Appointment</h2>
          <form onSubmit={handleReschedule}>
            <label htmlFor="newDate">Select New Date:</label>
            <input
              type="date"
              id="newDate"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              min={getMinDate()} // Minimum allowed date
              max={getMaxDate()} // Maximum allowed date
              required
            />

            <label htmlFor="newTimeSlot">Select New Time Slot:</label>
            <select
              id="newTimeSlot"
              value={newTimeSlot}
              onChange={(e) => setNewTimeSlot(e.target.value)}
              required
            >
              <option value="">Select Time Slot</option>
              <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
              <option value="03:00 PM - 05:00 PM">03:00 PM - 05:00 PM</option>
              <option value="06:00 PM - 08:00 PM">06:00 PM - 08:00 PM</option>
            </select>

            <div>
              <button type="submit">Reschedule</button>
              <button type="button" onClick={closeRescheduleForm}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div>
        <h2>Pending Appointments</h2>
        {pendingAppointments.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Owner's Email</th>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingAppointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td>{appointment.ownerEmail}</td>
                  <td>{new Date(appointment.date).toLocaleDateString()}</td>
                  <td>{appointment.timeSlot}</td>
                  <td>
                    <button onClick={() => openRescheduleForm(appointment._id)}>Reschedule</button>
                    <button onClick={() => handleDelete(appointment._id)}>Cancel</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div>No pending appointments.</div>
        )}
      </div>
      <div>
        <h2>Confirmed Appointments</h2>
        {confirmedAppointments.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Owner's Email</th>
                <th>Date</th>
                <th>Time Slot</th>
              </tr>
            </thead>
            <tbody>
              {confirmedAppointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td>{appointment.ownerEmail}</td>
                  <td>{new Date(appointment.date).toLocaleDateString()}</td>
                  <td>{appointment.timeSlot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div>No confirmed appointments.</div>
        )}
      </div>
      <div>
        <h2>Cancelled Appointments</h2>
        {cancelledAppointments.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Owner's Email</th>
                <th>Date</th>
                <th>Time Slot</th>
              </tr>
            </thead>
            <tbody>
              {cancelledAppointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td>{appointment.ownerEmail}</td>
                  <td>{new Date(appointment.date).toLocaleDateString()}</td>
                  <td>{appointment.timeSlot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div>No cancelled appointments.</div>
        )}
      </div>
    </div>
  );
};

export default AppointmentList;
