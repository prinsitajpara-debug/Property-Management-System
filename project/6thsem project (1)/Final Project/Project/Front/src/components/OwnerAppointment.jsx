import React, { useState, useEffect } from 'react';
import axios from 'axios';
import style from './OwnerAppointment.module.css';

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState('');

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
      const response = await axios.post('http://localhost:5000/appointment/owner', { email });
      setAppointments(response.data);
    } catch (err) {
      setError('Error fetching appointments');
      console.error('Error fetching appointments:', err);
    }
  };

  const handleAccept = async (appointmentId) => {
    try {
      const details = 'confirmed'
      await axios.put(`http://localhost:5000/appointment/${appointmentId}/${details}`);
      // Refresh appointments after update
      fetchAppointments(localStorage.getItem('userEmail'));
    } catch (err) {
      console.error('Error confirming appointment:', err);
    }
  };

  const handledelete = async (appointmentId) => {
    try {
      const details = 'cancelled'
      await axios.put(`http://localhost:5000/appointment/${appointmentId}/${details}`);
      // Refresh appointments after update
      fetchAppointments(localStorage.getItem('userEmail'));
    } catch (err) {
      console.error('Error confirming appointment:', err);
    }
  };
  const pendingAppointments = appointments.filter(appointment => appointment.status === 'pending');
  const confirmedAppointments = appointments.filter(appointment => appointment.status === 'confirmed');
  const cancelledAppointments = appointments.filter(appointment => appointment.status === 'cancelled');

  return (
    <div className={style.container}>
      <h1>Your Appointments</h1>
      {error && <div>{error}</div>}
      <div id={style.pending}>
        <h2>Pending Appointments</h2>
        {pendingAppointments.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Client's Email</th>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingAppointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td>{appointment.userEmail}</td>
                  <td>{new Date(appointment.date).toLocaleDateString()}</td>
                  <td>{appointment.timeSlot}</td>
                  <td>
                    <button onClick={() => handleAccept(appointment._id)}>Accept</button>
                    <button onClick={() => handledelete(appointment._id)}>Reject</button>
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
                <th>Client's Email</th>
                <th>Date</th>
                <th>Time Slot</th>
              </tr>
            </thead>
            <tbody>
              {confirmedAppointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td>{appointment.userEmail}</td>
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
                <th>Client's Email</th>
                <th>Date</th>
                <th>Time Slot</th>
              </tr>
            </thead>
            <tbody>
              {cancelledAppointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td>{appointment.userEmail}</td>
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
