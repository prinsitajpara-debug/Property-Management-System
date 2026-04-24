import React, { useEffect, useState } from "react";
import axios from "axios";
import style from "./OwnerList.module.css";

const ClientList = () => {
  const [users, setUsers] = useState([]);

  const fetchUserDetails = async () => {
    try {
      const userrole = 'buyer';
      const response = await axios.get(`http://localhost:5000/admin/${userrole}`);
      const value = response.data;
      console.log(value);
      setUsers(value);
    } catch (error) {
      alert(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const handleVerifyClick = async (userId) => {
    const confirm = window.confirm('Are you sure all property details are correct?');
    if (confirm) {
      try {
        const response = await axios.post(`http://localhost:5000/admin/${userId}`);
        const updatedUser = response.data;

        // Update the specific user in the users state
        setUsers((prevUsers) =>
          prevUsers.map((user) =>
            user._id === userId ? { ...user, user_details: updatedUser.user_details } : user
          )
        );
      } catch (error) {
        alert(error.response?.data || error.message);
      }
      fetchUserDetails();
    }

  };

  if (users.length === 0) {
    return <div>No Clients found</div>;
  } else {
    return (
      <>
        <h1 id={style.hhh}>Client Profiles</h1>
        <div id={style.ownerlist}>
          {users.map(({ _id, name, email, address, contactNo, user_details }) => (
            <div key={_id} id={style.para}>
              <p>Id: {_id}</p>
              <p>Name: {name}</p>
              <p>Email: {email}</p>
              <p>Address: {address}</p>
              <p>Contact No: {contactNo}</p>
              <p>Status: {user_details}</p>
              {user_details !== 'verified' && (
                <button id={style.verify} onClick={() => handleVerifyClick(_id)}>Verify Client</button>
              )}
            </div>
          ))}
        </div>
      </>
    );
  }
};

export default ClientList;
