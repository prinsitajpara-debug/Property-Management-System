const User = require('../models/userModel');

const createUser = async (userData) => {
  try {
    const { name, email, address, contactNo, password, REpassword, role } = userData;

    //checking that user with provided email already exist or not
    const existUser = await User.findOne({ email });
    if (existUser) {
      return { success: false, error: 'user with this email already exists' };
    } else {
      const newUser = new User({
        name,
        email,
        address,
        contactNo,
        password,
        REpassword,
        role,
        user_details: 'Unverified',
      });
      await newUser.save();
      return {
        success: true, message: 'user signup successfully'
      };
    }




  } catch (error) {
    console.error(error);
    return { success: false, error: 'server error' };
  }
};

module.exports = { createUser };