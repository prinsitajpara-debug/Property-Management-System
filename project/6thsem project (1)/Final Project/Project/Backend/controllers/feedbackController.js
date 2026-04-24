const Feedback = require('../models/feedbackModel');

const submitFeedback = async (req, res) => {
  const { email, feedback } = req.body;

  try {
    const newFeedback = new Feedback({ email, feedback });
    await newFeedback.save();
    res.status(201).json({ message: 'Feedback submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting feedback', error });
  }
};

const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find();
    res.status(200).json(feedbacks);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving feedbacks', error });
  }
};

module.exports = { submitFeedback, getAllFeedbacks };
