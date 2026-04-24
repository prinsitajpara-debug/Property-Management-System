const express = require('express');
const { createUser } = require('../controllers/userController');

const router = express.Router();

router.post('/', async (req, res) => {
  const result = await createUser(req.body);
  if (result.success) {
    res.status(201).json({ message: result.message });
  } else {
    res.status(500).json({ error: result.error });
  }
});

module.exports = router;