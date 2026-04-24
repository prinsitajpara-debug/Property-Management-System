
import '../App.css'

// import "bootstrap/dist/css/bootstrap.min.css";
import Sidebar from "./Sidebar";
import { useState } from 'react';
import Property from './Property';
import Add from './AddProperty';
import OwnerAppointment from './OwnerAppointment';
import Feedback from './Feedback';
import style from './Buyer.module.css'

const seller = () => {
  const [selectedTab, setSelectedTab] = useState(null);

  function change() {
    if (selectedTab === "My Properties") {
      return <Property></Property>
    }
    else if (selectedTab === "Add Property") {
      return <Add></Add>
    }
    else if (selectedTab === "Appointment") {
      return <OwnerAppointment></OwnerAppointment>
    }
    else if (selectedTab === "Feedback") {
      return <Feedback></Feedback>
    }
    else {
      return (<div id={style.aaa}><div id={style.vvv}><h1>Welcome to your SwiftRealty Seller Dashboard!</h1><br></br>

        <p>Your dashboard is your control center for managing your property listings and appointments. We’ve equipped you with all the tools you need to effectively list, manage, and sell or rent your properties.</p><hr></hr></div>
        <h5>Profile Management:</h5><br></br>
        <p>
          View and Update Profile:-- Ensure your personal and contact information is always current and correct.
        </p>
        <h5>Property Listings</h5><br></br>

        <p>   Add New Properties:-- List your properties for sale or rent with detailed information and high-quality images.
          Manage Listings:-- Edit or remove existing property listings to keep your portfolio accurate and up-to-date.
        </p>

        <h5>Appointment Management</h5><br></br>
        <p> View Buyer Appointments:-- See all scheduled appointments for viewings of your properties.
          Accept or Cancel Appointments:-- Manage your viewing schedule by accepting or canceling appointments as needed.</p>
        <h5>Feedback Submission</h5><br></br>
        <p> Provide Feedback:-- Share your experiences by providing feedback on clients you have deal with. Your input helps improve our platform and services.
        </p>
      </div>

      );
    }

  }
  return (
    <div className='compo'>
      <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab}></Sidebar>
      <div className='compo2'>
        {change()}
      </div>
    </div>

  );
};


export default seller;
