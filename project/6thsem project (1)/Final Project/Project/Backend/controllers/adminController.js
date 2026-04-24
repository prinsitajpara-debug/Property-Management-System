const User = require('../models/userModel');


const OwnerDetails = async (req, res) => {
  try {
    const { role } = req.params;

    //checking that user with provided email already exist or not
    const existUser = await User.find({ role });
    if (existUser) {
      res.json(existUser)
    } else {
      res.status(500).json({ message: 'user not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
}

const verifyDetails = async (req, res) => {
  try {

    //checking that user with provided email already exist or not
    const existUser = await User.findById(req.params.id);
    if (!existUser) {
      return res.status(404).json({ message: 'Property not found' });
    }

    existUser.user_details = 'verified';
    await existUser.save();
    res.json({ message: 'user status updated to verified' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  OwnerDetails,
  verifyDetails
};