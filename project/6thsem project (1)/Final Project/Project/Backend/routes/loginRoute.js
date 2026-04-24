const express = require('express');
const { login } = require('../controllers/loginController');
const router = express.Router();



router.post('/', async (req, res) => {
  const result = await login(req.body);
  if (result.success) {
    res.status(201).json(result.role);
  } else {
    res.status(500).json({ error: result.error });
  }
});

module.exports = router;