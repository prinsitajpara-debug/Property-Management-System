import style from "./Signup.module.css";
import { FaRegAddressBook } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import { LuContact2 } from "react-icons/lu";
import { FaUser } from "react-icons/fa";
import { IoMdCreate } from "react-icons/io";
import { RiLockPasswordFill } from "react-icons/ri";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";




const Signup = () => {

  const navigate = useNavigate();
  const [formdata, setformdata] = useState({
    name: '',
    email: '',
    address: '',
    contactNo: '',
    password: '',
    REpassword: '',
    role: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // Only allow numbers for contactNo and limit to 10 digits
    if (name === "contactNo") {
      newValue = newValue.replace(/[^0-9]/g, '').slice(0, 10);
    }

    // Limit name to 50 characters
    if (name === "name") {
      newValue = newValue.slice(0, 50);
    }

    // Limit address to 100 characters
    if (name === "address") {
      newValue = newValue.slice(0, 100);
    }

    setformdata({ ...formdata, [name]: newValue });
    setErrors({ ...errors, [name]: '' });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    let errors = {};
    if (!formdata.name) {
      errors.name = 'name is required';
    }

    if (!formdata.email) {
      errors.email = 'email is required';
    } else if (!/\S+@\S+\.\S+/.test(formdata.email)) {
      errors.email = 'email is invalid';
    }

    if (!formdata.address) {
      errors.address = 'address is required';
    }

    if (!formdata.contactNo) {
      errors.contactNo = 'mobile number is required';
    } else if (!/^\d{10}$/.test(formdata.contactNo)) {
      errors.contactNo = 'mobile number is invalid'
    }

    if (!formdata.password) {
      errors.password = 'password is required';
    } else if (formdata.password.length < 8) {
      errors.password = 'password must be at least 8 characters long';
    } else if (!/[A-Z]/.test(formdata.password)) {
      errors.password = 'password must contain at least one uppercase letter';
    } else if (!/[a-z]/.test(formdata.password)) {
      errors.password = 'password must contain at least one lowercase letter';
    } else if (!/[0-9]/.test(formdata.password)) {
      errors.password = 'password must contain at least one number';
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formdata.password)) {
      errors.password = 'password must contain at least one special character';
    }

    if (!formdata.REpassword) {
      errors.REpassword = 'please re-enter password';
    } else if (formdata.password != formdata.REpassword) {
      errors.REpassword = "passwords don't match";
    };

    if (!formdata.role) {
      errors.role = 'select your role';
    }

    if (Object.keys(errors).length === 0) {
      try {
        console.log(formdata);
        const response = await fetch("http://localhost:5000/signup", {
          method: "POST",
          body: JSON.stringify(formdata),
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!response.ok) {
          const errorData = await response.json();
          alert(JSON.stringify(errorData) || 'signup failed');
        } else {
          const data = await response.json();
          console.log(data);
          alert('signup successfull..');
          navigate('/login');
        }
      } catch (error) {
        alert(error);
      }
      setformdata({
        name: '',
        email: '',
        address: '',
        contactNo: '',
        password: '',
        REpassword: '',
        role: ''
      });
    } else {
      setErrors(errors);
    }

  };

  const handleClick = () => {
    if (
      !formdata.name &&
      !formdata.email &&
      !formdata.address &&
      !formdata.contactNo &&
      !formdata.password &&
      !formdata.REpassword &&
      !formdata.role
    ) {
      setErrors({ form: 'please fill all required fields...' });
    }
  };



  return (
    <div id={style.body}>
      <div id={style.Signup}>
        <form onSubmit={handleSubmit} method="POST">
          <h1>SIGN-UP</h1>
          <div id={style.inputbox}>
            <input type="text" placeholder="Enter Your Name" name="name" value={formdata.name} onChange={handleChange} required maxLength={50}></input>
            <FaUser id={style.icon} />
            {errors.name && <div id="error" style={{ color: 'white' }}>{errors.name}</div>}
          </div>
          <div id={style.inputbox}>
            <input type="email" placeholder="Enter Your Email" name="email" value={formdata.email} onChange={handleChange} required></input>
            <MdOutlineMail id={style.icon} />
            {errors.email && <div id="error" style={{ color: 'white' }}>{errors.email}</div>}
          </div>
          <div id={style.inputbox}>
            <input type="text" placeholder="Enter Address" name="address" value={formdata.address} onChange={handleChange} required maxLength={100}></input>
            <FaRegAddressBook id={style.icon} />
            {errors.address && <div id="error" style={{ color: 'white' }}>{errors.address}</div>}
          </div>
          <div id={style.inputbox}>
            <input type="text" placeholder="Enter Mobile Number" name="contactNo" value={formdata.contactNo} onChange={handleChange} required></input>
            <LuContact2 id={style.icon} />
            {errors.contactNo && <div id="error" style={{ color: 'white' }}>{errors.contactNo}</div>}
          </div>
          <div id={style.inputbox}>
            <input type="password" placeholder="Create Password" name="password" value={formdata.password} onChange={handleChange} required></input>
            <IoMdCreate id={style.icon} />
            {errors.password && <div id="error" style={{ color: 'white' }}>{errors.password}</div>}
          </div>
          <div id={style.inputbox}>
            <input type="password" placeholder="Re-Enter Password" name="REpassword" value={formdata.REpassword} onChange={handleChange} required></input>
            <RiLockPasswordFill id={style.icon} />
            {errors.REpassword && <div id="error" style={{ color: 'white' }}>{errors.REpassword}</div>}
          </div>
          <div id={style.inputbox}>
            <select name="role" value={formdata.role} onChange={handleChange} required>

              <option value="" disabled>Select your role</option>
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
            {errors.role && <div id="error" style={{ color: 'white' }}>{errors.role}</div>}
          </div>
          <button type="submit" onClick={handleClick}>Sign-Up</button>
          {errors.form && <p id="error" style={{ color: 'white' }}>{errors.form}</p>}
        </form>
      </div>
    </div>
  );
};


export default Signup;