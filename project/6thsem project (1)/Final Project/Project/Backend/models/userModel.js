const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  address: String,
  contactNo: Number,
  password: String,
  REpassword: String,
  role: String,
  user_details: String,
});

const User = mongoose.model("users", userSchema);

module.exports = User;