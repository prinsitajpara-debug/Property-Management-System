


import "bootstrap/dist/css/bootstrap.min.css";
import AdminSidebar from './AdminSidebar';
import { useState } from 'react';
import style from './Admin.module.css'

import AdminPropList from './AdminPropList';
import OwnerList from './OwnerList';
import ClientList from './ClientList';
import FeedbackList from "./FeedbackList";

const Admin = () => {
  const [selectedTab, setSelectedTab] = useState(null);

  function change() {
    if (selectedTab === "View Properties") {
      return <AdminPropList></AdminPropList>
    }
    else if (selectedTab === "View Owners") {
      return <OwnerList></OwnerList>
    }
    else if (selectedTab === "View Clients") {
      return <ClientList></ClientList>
    }
    else if (selectedTab === "Suggestions") {
      return <FeedbackList></FeedbackList>
    }
    else {
      return (<div id={style.aaa}><div id={style.vvv}><h1>Welcome to the SwiftRealty Admin Dashboard!</h1><br></br>

        <p>As an admin, you have the power to oversee and manage every aspect of our property management platform. Your dashboard is designed to provide you with a comprehensive overview and control over users, properties, and feedback</p><hr></hr><br></br></div>
        <h5>User Management:</h5><br></br>
        <p>
          View and Verify Users: Monitor all registered buyers and sellers. Verify their credentials to ensure a safe and trustworthy platform.
        </p>
        <h5>Property Management</h5><br></br>

        <p>Property Listings: Access and review all property listings. Verify their authenticity and ensure they meet our standards.</p>

        <h5>Review Feedback</h5><br></br>
        <p> Access feedback from buyers and sellers to gauge platform performance and address any concerns promptly.</p>
      </div>
      );
    }

  }
  return (
    <div className='compo'>
      <AdminSidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab}></AdminSidebar>
      <div className='compo2'>
        {change()}
      </div>
    </div>

  );
};


export default Admin;
