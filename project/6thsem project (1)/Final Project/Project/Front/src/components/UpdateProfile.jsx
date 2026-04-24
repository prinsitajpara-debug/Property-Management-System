import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserdata } from '../context/userContext';

const UpdateProfile = () => {
  const { data, setdata } = useUserdata();
  console.log({ data, setdata });
  return <h1>hii</h1>

};

export default UpdateProfile;