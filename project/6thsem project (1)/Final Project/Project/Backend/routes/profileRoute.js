const express = require('express');
const { profile, updateUserProfile } = require('../controllers/profileController');
const router = express.Router();

router.post('/', async (req, res) => {
  const result = await profile(req.body);
  if (result.success) {
    res.status(201).json(result.user);
  } else {
    res.status(500).json({ error: result.error });
  }
});

router.post('/updateProfile', updateUserProfile);



module.exports = router;