import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./FeedbackList.module.css";

const FeedbackList = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const response = await axios.get('http://localhost:5000/feedback');
        setFeedbacks(response.data);
      } catch (error) {
        console.error('Error fetching feedbacks:', error);
        alert(error.response?.data || error.message);
      }
    };

    fetchFeedbacks();
  }, []);

  if (feedbacks.length === 0) {
    return <div>No feedbacks found</div>;
  }

  return (
    <>
      <h1 id={style.hh}>All Feedbacks</h1>
      <div id={style.feedlist}>
        {feedbacks.map(({ _id, email, feedback }) => (
          <div id={style.feedback} key={_id}>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Suggestion:</strong> {feedback}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default FeedbackList;
