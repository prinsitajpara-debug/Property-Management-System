const User = require('../models/userModel');


const profile = async (userData) => {
  try {
    const { email } = userData;

    //checking that user with provided email already exist or not
    const existUser = await User.findOne({ email });
    if (existUser) {
      return { success: true, user: existUser };
    } else {
      return { success: false, error: 'Invalid user' };
    }
  } catch (error) {
    console.error(error);
    return { success: false, error: 'server error' };
  }
}

const updateUserProfile = async (req, res) => {
  const { email, name, address, contactNo } = req.body;

  if (!/^[0-9]{10}$/.test(contactNo)) {
    return res.status(400).json({ msg: 'Contact number must be exactly 10 digits and contain only numbers' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    user.name = name || user.name;
    user.address = address || user.address;
    user.contactNo = contactNo || user.contactNo;

    await user.save();

    res.json(user);
  } catch (error) {
    res.status(500).json({ msg: 'Server Error' });
  }
};

module.exports = {
  profile,
  updateUserProfile
};