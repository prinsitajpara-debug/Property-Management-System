// controllers/propertyController.js

const Property = require('../models/propertyModel');

const getProperties = async (req, res) => {
  const { userEmail } = req.params;
  try {
    const properties = await Property.find({ ownerEmail: userEmail });
    res.status(200).json(properties);
  } catch (error) {
    console.error('Error fetching properties:', error);
    res.status(500).json({ message: 'Failed to fetch properties', error: error.message });
  }
};

const updateProperty = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    const updatedProperty = await Property.findByIdAndUpdate(id, updates, { new: true });
    res.status(200).json(updatedProperty);
  } catch (error) {
    console.error('Error updating property:', error);
    res.status(500).json({ message: 'Failed to update property', error: error.message });
  }
};

const deleteProperty = async (req, res) => {
  const { id } = req.params;

  try {
    await Property.findByIdAndDelete(id);
    res.status(200).json({ message: 'Property deleted successfully' });
  } catch (error) {
    console.error('Error deleting property:', error);
    res.status(500).json({ message: 'Failed to delete property', error: error.message });
  }
};

const addImages = async (req, res) => {
  const { id } = req.params;
  const { files } = req;

  try {
    const property = await Property.findById(id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    property.images = [];
    const imagePaths = files.map(file => file.path);
    property.images.push(...imagePaths);
    await property.save();

    res.status(200).json(property);
  } catch (error) {
    console.error('Error adding images to property:', error);
    res.status(500).json({ message: 'Failed to add images to property', error: error.message });
  }
};

module.exports = {
  getProperties,
  updateProperty,
  deleteProperty,
  addImages
};
