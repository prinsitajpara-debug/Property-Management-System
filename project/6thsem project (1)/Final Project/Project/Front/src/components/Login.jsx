import { MdOutlineMail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import style from "./Login.module.css";
import { Link } from 'react-router-dom';
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Login = () => {

  const navigate = useNavigate();
  const [formdata, setformdata] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});


  const handleChange = (e) => {
    setformdata({ ...formdata, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let errors = {};

    if (!formdata.email) {
      errors.email = 'email is required';
    } else if (!/\S+@\S+\.\S+/.test(formdata.email)) {
      errors.email = 'email is invalid';
    }
    if (!formdata.password) {
      errors.password = 'password is required';
    }

    if (Object.keys(errors).length === 0) {
      try {
        console.log(formdata)
        const response = await fetch("http://localhost:5000/login", {
          method: "POST",
          body: JSON.stringify(formdata),
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!response.ok) {
          const errorData = await response.json();
          alert(JSON.stringify(errorData) || 'login failed');
        } else {
          const d1 = await response.json();
          const value = JSON.stringify(d1);
          console.log(value);
          alert('login successfull..');
          if (value == '"buyer"') {
            navigate('/buyer');
          }
          else if (value == '"seller"') {
            navigate('/seller');
          }
          else {
            navigate('/admin');
          }

        }
      } catch (error) {
        alert(error);
      }
      setformdata({
        email: '',
        password: ''
      });
    } else {
      setErrors(errors);
    }

  };


  const handleClick = (userEmail) => {
    if (
      !formdata.email &&
      !formdata.password
    ) {
      setErrors({ form: 'please fill all required fields...' });
    }
    else {
      localStorage.setItem('userEmail', userEmail);
    }
  };



  return (
    <div className={style.body}>
      <div className={style.login}>
        <form onSubmit={handleSubmit}>
          <h1>Login</h1>
          <div className={style.inputbox}>
            <input type="email" placeholder="Enter Your Email" name="email" value={formdata.email} onChange={handleChange} required></input>
            <MdOutlineMail className={style.icon} />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>
          <div className={style.inputbox}>
            <input type="password" placeholder="Create Password" name="password" value={formdata.password} onChange={handleChange} required></input>               <RiLockPasswordFill className={style.icon} />
            {errors.password && <div className="error">{errors.password}</div>}
          </div>
          {/* <div className={style.forgot}>
            <a href="#">Forgot password?</a>
          </div> */}
          <button id={style.loginbtn} onClick={() => handleClick(formdata.email)}>Login</button>
          {errors.form && <p className="error">{errors.form}</p>}
          <div className={style.register}>
            <p>Don't have an account?<Link to="/signup">Register here</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
};


export default Login;