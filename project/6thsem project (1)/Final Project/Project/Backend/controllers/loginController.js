const User = require('../models/userModel');


const login = async (userData) => {
  try {
    const { email, password } = userData;

    //checking that user with provided email already exist or not
    const existUser = await User.findOne({ email, password });
    if (existUser) {
      return { success: true, message: 'user login successfully', role: existUser.role };
    } else {
      return { success: false, error: 'Invalid user' };
    }
  } catch (error) {
    console.error(error);
    return { success: false, error: 'server error' };
  }
}

module.exports = { login };