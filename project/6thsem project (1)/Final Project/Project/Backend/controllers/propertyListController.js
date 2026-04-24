
const Property = require('../models/propertyModel');

exports.displayAllProp = async (req, res) => {

  try {
    const properties = await Property.find();
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.updateprop = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    property.prop_details = 'verified';
    await property.save();
    res.json({ message: 'Property status updated to verified' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating property status' });
  }
};