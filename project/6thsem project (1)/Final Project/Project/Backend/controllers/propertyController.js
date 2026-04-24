const Property = require('../models/propertyModel');
const fs = require('fs');
const path = require('path');

const addProperty = async (req, res) => {

  const { propertyType, location, transactionType, rentAmount, sellAmount, status, ownerEmail, ownerContactNo, city } = req.body;

  const imagespath = req.files.map(file => file.path);
  const details = 'UnVerified'

  try {
    const property = new Property({
      propertyType,
      location,
      transactionType,
      rentAmount,
      sellAmount,
      status,
      ownerEmail,
      ownerContactNo,
      city,
      images: imagespath,
      prop_details: details,
    });
    const data = await property.save();
    res.status(200).send({ success: true, data: data })
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



module.exports = {
  addProperty
}
