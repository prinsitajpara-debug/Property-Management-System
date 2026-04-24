const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  propertyType: String,
  location: String,
  transactionType: String,
  rentAmount: Number,
  sellAmount: Number,
  status: String,
  ownerEmail: String,
  ownerContactNo: String,
  city: String,
  images: [{ type: String }],
  prop_details: String,
});

module.exports = mongoose.model('Property', propertySchema);