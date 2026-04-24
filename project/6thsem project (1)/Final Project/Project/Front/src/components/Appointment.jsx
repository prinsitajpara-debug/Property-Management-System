import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import styles from './Appointment.module.css';

const Appointment = () => {
  const [ownerEmail, setOwnerEmail] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const ownerEmail = localStorage.getItem('ownerEmail');
    const userEmail = localStorage.getItem('userEmail');
    setOwnerEmail(ownerEmail);
    setUserEmail(userEmail);
  }, []);

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getNextMonthDate = () => {
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    return nextMonth.toISOString().split('T')[0];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send appointment data to the backend
      const response = await axios.post('http://localhost:5000/appointment', {
        ownerEmail,
        userEmail,
        date: selectedDate,
        timeSlot: selectedTimeSlot
      });
      console.log('Appointment created:', response.data);
      // Reset form fields after successful submission
      setSelectedDate('');
      setSelectedTimeSlot('');
      setError('');
      alert('Appointment Created.');
      navigate('/buyer');
    } catch (err) {
      setError('Error creating appointment');
      console.error('Error creating appointment:', err);
    }
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
  };

  const handleTimeSlotChange = (e) => {
    setSelectedTimeSlot(e.target.value);
  };

  return (
    <div className={styles.container}>
      <h1>Schedule Appointment</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="ownerEmail">Owner's Email:</label>
          <input type="email" id="ownerEmail" value={ownerEmail} readOnly />
        </div>
        <div>
          <label htmlFor="userEmail">Client's Email:</label>
          <input type="email" id="userEmail" value={userEmail} readOnly />
        </div>
        <div>
          <label htmlFor="date">Select Date:</label>
          <input type="date" id="date" value={selectedDate} onChange={handleDateChange} min={getTomorrowDate()} max={getNextMonthDate()} required />
        </div>
        <div>
          <label htmlFor="timeSlot">Select Time Slot:</label>
          <select id="timeSlot" value={selectedTimeSlot} onChange={handleTimeSlotChange} required>
            <option value="">Select Time Slot</option>
            <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
            <option value="03:00 PM - 05:00 PM">03:00 PM - 05:00 PM</option>
            <option value="06:00 PM - 08:00 PM">06:00 PM - 08:00 PM</option>
          </select>
        </div>
        <button type="submit">Submit</button>
        {error && <div className={styles.error}>{error}</div>}
      </form>
    </div>
  );
};

export default Appointment;
