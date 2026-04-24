import React, { useState, useEffect } from 'react';
import axios from 'axios';
import style from './Add.module.css';


const AddProperty = () => {
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {

    const user = localStorage.getItem('userEmail');
    setUserEmail(user);
  }, []);
  const [formData, setFormData] = useState({
    propertyType: '',
    location: '',
    transactionType: '',
    rentAmount: '',
    sellAmount: '',
    status: '',
    ownerEmail: '',
    ownerContactNo: '',
    city: '',
    images: []
  });

  useEffect(() => {
    // After userEmail is fetched, update ownerEmail in formData
    setFormData(prevState => ({
      ...prevState,
      ownerEmail: userEmail
    }));
  }, [userEmail]);

  const [errors, setErrors] = useState({});
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value
    }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
  };

  const handleFileChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      images: e.target.files
    }));
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.propertyType) errors.propertyType = 'Property type is required';
    if (!formData.location) errors.location = 'Location is required';
    if (!formData.transactionType) errors.transactionType = 'Transaction type is required';
    if (formData.transactionType === 'rent' && !formData.rentAmount) {
      errors.rentAmount = 'Rent amount is required';
    } else if (formData.transactionType === 'sell' && !formData.sellAmount) {
      errors.sellAmount = 'Sell amount is required';
    } else if (formData.transactionType === 'sell/rent') {
      if (!formData.rentAmount) errors.rentAmount = 'Rent amount is required';
      if (!formData.sellAmount) errors.sellAmount = 'Sell amount is required';
    }
    if (!formData.status) errors.status = 'Status is required';
    if (!formData.ownerEmail) {
      errors.ownerEmail = 'Owner email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.ownerEmail)) {
      errors.ownerEmail = 'Email is invalid';
    }
    if (!formData.ownerContactNo) {
      errors.ownerContactNo = 'Owner contact number is required';
    } else if (!/^\d{10}$/.test(formData.ownerContactNo)) {
      errors.ownerContactNo = 'Contact number must be 10 digits';
    }
    if (!formData.city) {
      errors.city = 'City is required';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const data = new FormData();
    data.append('propertyType', formData.propertyType);
    data.append('location', formData.location);
    data.append('transactionType', formData.transactionType);
    data.append('rentAmount', formData.rentAmount);
    data.append('sellAmount', formData.sellAmount);
    data.append('status', formData.status);
    data.append('ownerEmail', formData.ownerEmail);
    data.append('ownerContactNo', formData.ownerContactNo);
    data.append('city', formData.city);
    for (let i = 0; i < formData.images.length; i++) {
      data.append('images', formData.images[i]);
    }

    try {
      const response = await axios.post('http://localhost:5000/property', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      console.log('Property added successfully:', response.data);
      setSubmitSuccess(true);
      setSubmitError('');
      setFormData({
        propertyType: '',
        location: '',
        transactionType: '',
        rentAmount: '',
        sellAmount: '',
        status: '',
        ownerEmail: userEmail,
        ownerContactNo: '',
        city: '',
        images: []
      });
    } catch (error) {
      console.error('Error adding property:', error.response ? error.response.data : error.message);
      setSubmitError(error.response ? error.response.data.message : error.message);
      setSubmitSuccess(false);
    }
  };

  return (
    <div className={style.body}>
      <div className={style.formContainer}>
        <form onSubmit={handleSubmit}>
          <h1>Add Property</h1>
          {submitSuccess && <div className="success-message">Property added successfully!</div>}
          {submitError && <div className={style.error}>{submitError}</div>}
          <div className={style.inputbox}>
            <input
              type="text"
              name="propertyType"
              placeholder="Property Type"
              value={formData.propertyType}
              onChange={handleChange}
            />
            {errors.propertyType && <div className={style.error}>{errors.propertyType}</div>}
          </div>
          <div className={style.inputbox}>
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
            />
            {errors.location && <div className={style.error}>{errors.location}</div>}
          </div>
          <div className={style.inputbox}>
            <select
              name="transactionType"
              value={formData.transactionType}
              onChange={handleChange}
            >
              <option value="">Select Transaction Type</option>
              <option value="rent">Rent Property</option>
              <option value="sell">Sell Property</option>
              <option value="sell/rent">Sell/Rent Property</option>
            </select>
            {errors.transactionType && <div className={style.error}>{errors.transactionType}</div>}
          </div>
          {formData.transactionType === 'rent' && (
            <div className={style.inputbox}>
              <input
                type="text"
                name="rentAmount"
                placeholder="Rent Amount"
                value={formData.rentAmount}
                onChange={handleChange}
              />
              {errors.rentAmount && <div className={style.error}>{errors.rentAmount}</div>}
            </div>
          )}
          {formData.transactionType === 'sell' && (
            <div className={style.inputbox}>
              <input
                type="text"
                name="sellAmount"
                placeholder="Sell Amount"
                value={formData.sellAmount}
                onChange={handleChange}
              />
              {errors.sellAmount && <div className={style.error}>{errors.sellAmount}</div>}
            </div>
          )}
          {formData.transactionType === 'sell/rent' && (
            <>
              <div className={style.inputbox}>
                <input
                  type="text"
                  name="rentAmount"
                  placeholder="Rent Amount"
                  value={formData.rentAmount}
                  onChange={handleChange}
                />
                {errors.rentAmount && <div className={style.error}>{errors.rentAmount}</div>}
              </div>
              <div className={style.inputbox}>
                <input
                  type="text"
                  name="sellAmount"
                  placeholder="Sell Amount"
                  value={formData.sellAmount}
                  onChange={handleChange}
                />
                {errors.sellAmount && <div className={style.error}>{errors.sellAmount}</div>}
              </div>
            </>
          )}
          <div className={style.inputbox}>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="">Select Status</option>
              <option value="available">Available</option>
              <option value="on rent">On Rent</option>
            </select>
            {errors.status && <div className={style.error}>{errors.status}</div>}
          </div>
          <div className={style.inputbox}>
            <input
              type="email"
              name="ownerEmail"
              placeholder="Owner Email"
              value={formData.ownerEmail}
              readOnly
            />
            {errors.ownerEmail && <div className={style.error}>{errors.ownerEmail}</div>}
          </div>
          <div className={style.inputbox}>
            <input
              type="text"
              name="ownerContactNo"
              placeholder="Owner Contact Number"
              value={formData.ownerContactNo}
              onChange={handleChange}
            />
            {errors.ownerContactNo && <div className={style.error}>{errors.ownerContactNo}</div>}
          </div>
          <div className={style.inputbox}>
            <input
              type="text"
              name="city"
              placeholder="city"
              value={formData.city}
              onChange={handleChange}
            />
            {errors.city && <div className={style.error}>{errors.city}</div>}
          </div>
          <div className={style.inputbox}>
            <input
              type="file"
              name="images"
              multiple
              onChange={handleFileChange}
            />
            {errors.images && <div className={style.error}>{errors.images}</div>}
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default AddProperty;
