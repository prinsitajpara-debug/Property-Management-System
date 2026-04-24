
import Header from "./Header"
import { useState } from 'react';
import PropertyList from './PropertyList';
import SearchProperty from './SearchProperty';
import UserAppointment from './UserAppointment';
import Feedback from './Feedback';
import style from './Buyer.module.css'

const Buyer = () => {
  const [selectedTab, setSelectedTab] = useState(null);

  function change() {
    if (selectedTab === "View Properties") {
      return <PropertyList></PropertyList>
    }
    else if (selectedTab === "Search Properties") {
      return <SearchProperty></SearchProperty>
    }
    else if (selectedTab === "Appointments") {
      return <UserAppointment></UserAppointment>
    }
    else if (selectedTab === "Feedback") {
      return <Feedback></Feedback>
    }
    else {
      return (<div id={style.aaa}><div id={style.vvv}><h1>Welcome to your SwiftRealty Buyer Dashboard!</h1><br></br>

        <p>Your dashboard is designed to make your property search and management experience seamless and enjoyable. Explore the features that put you in control of finding your perfect property.</p><hr></hr></div>
        <h5>Profile Management:</h5><br></br>
        <p>
          View and Update Profile:-- Keep your personal information up-to-date and manage your account settings with ease.
        </p>
        <h5>Property Search</h5><br></br>

        <p>   Advanced Search Filters:-- Use various filters such as location, price range, property type, and more to find properties that match your criteria.
        </p>

        <h5>Appointment Scheduling</h5><br></br>
        <p> Schedule Viewings:--  Easily schedule appointments to view properties you’re interested in.<br></br>
          Manage Appointments:--  Reschedule or cancel appointments directly from your dashboard to suit your schedule.</p>
        <h5>Feedback Submission</h5><br></br>
        <p> Provide Feedback:-- Share your experiences by providing feedback on properties you have viewed. Your input helps improve our platform and services.
        </p>
      </div>

      );
    }

  }
  return (
    <div >
      <Header selectedTab={selectedTab} setSelectedTab={setSelectedTab} ></Header>
      <div>
        {change()}
      </div>
    </div>
  );
};

export default Buyer;
