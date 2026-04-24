import React, { useEffect, useState } from "react";
import axios from 'axios';
import style from "./clientProfile.module.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [userEmail, setUserEmail] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    contactNo: '',
  });

  useEffect(() => {
    const client = localStorage.getItem('userEmail');
    setUserEmail(client);
  }, []);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const response = await axios.post("http://localhost:5000/profile", { email: userEmail });
        setUser(response.data);
        setFormData({
          name: response.data.name,
          address: response.data.address,
          contactNo: response.data.contactNo,
        });
      } catch (error) {
        alert(error.response?.data || 'Login failed');
      }
    }
    if (userEmail) {
      fetchUserDetails();
    }
  }, [userEmail]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleUpdate = async () => {
    const contactNoPattern = /^[0-9]{10}$/;

    if (!formData.name || !formData.address || !formData.contactNo) {
      alert('All fields are required');
      return;
    }

    if (!contactNoPattern.test(formData.contactNo)) {
      alert('Contact number must be exactly 10 digits and contain only numbers');
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/profile/updateProfile", { email: userEmail, ...formData });
      setUser(response.data);
      setEditMode(false);
    } catch (error) {
      alert(error.response?.data || 'Update failed');
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  } else {
    const { _id, name, email, address, contactNo, user_details } = user;
    return (
      <div id={style.profile}>
        <h1>Profile</h1>
        <p><b>Id:</b> {_id}</p>
        <p><b>Name:</b> {name}</p>
        <p><b>Email:</b> {email}</p>
        <p><b>Address:</b> {address}</p>
        <p><b>Contact No:</b> {contactNo}</p>
        <p><b>Status: </b>{user_details}</p>

        {editMode ? (
          <div>
            <h2>Update Details</h2>
            <label>
              Name:
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
              />
            </label>
            <br />
            <label>
              Address:
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
              />
            </label>
            <br />
            <label>
              Contact No:
              <input
                type="text"
                name="contactNo"
                value={formData.contactNo}
                onChange={handleInputChange}
              />
            </label>
            <br />
            <button id={style.update} type="button" onClick={handleUpdate}>Save</button>
            <button id={style.update} type="button" onClick={() => setEditMode(false)}>Cancel</button>
          </div>
        ) : (
          <button id={style.update} type="button" onClick={() => setEditMode(true)}>Update Details</button>
        )}
      </div>
    );
  }
}

export default Profile;
