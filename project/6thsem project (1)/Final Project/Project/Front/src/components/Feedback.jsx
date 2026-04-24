import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./Feedback.module.css";

const Feedback = () => {
  const [userEmail, setUserEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('userEmail');
    if (user) {
      setUserEmail(user);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (feedback.trim() === '' || feedback.length < 10) {
      setError('Feedback cannot be empty and should be at least 10 characters long.');
      return;
    }

    try {
      await axios.post('http://localhost:5000/feedback', {
        email: userEmail,
        feedback,
      });
      setFeedback('');
      setError('');
      alert('Feedback submitted successfully');
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };

  return (
    <div className={style.container}>
      <h1>Feedback Form</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={userEmail}
            readOnly
          />
        </div>
        <div>
          <label htmlFor="feedback">Feedback:</label>
          <textarea
            id="feedback"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows="4"
            cols="50"
          />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button id={style.btn}>Submit</button>
      </form>
    </div>
  );
};

export default Feedback;
