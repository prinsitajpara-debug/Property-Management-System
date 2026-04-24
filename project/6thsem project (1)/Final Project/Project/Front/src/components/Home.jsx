import { IoReorderThreeOutline } from "react-icons/io5";
import { RiLogoutBoxRLine } from "react-icons/ri";
import style from "./Home.module.css";
import { Link } from 'react-router-dom';
import React, { useEffect } from 'react';



const Home = () => {

  useEffect(() => {
    const ownerEmail = localStorage.setItem('ownerEmail', null);
    const userEmail = localStorage.setItem('userEmail', null);
    console.log(userEmail);
  }, []);

  return <div className={style.body}>
    <div className={style.main}>
      <center>
        <img src="../logo.jpg" className={style.logo}></img>
        <h1>SwiftRealty - Your Ultimate Property Management System</h1>
        <p>Welcome to SwiftRealty, your one-stop solution for all your property management needs. Whether you're a property owner looking to sell or rent your property, or a client searching for your dream home, SwiftRealty has got you covered.
        </p>
      </center>
    </div>

    <div className={style.more}>
      <h2>Services Offered</h2>
      <div className={style.services}>
        <div className={style.serv} id={style.owner}>
          <section>
            <h2>For Property Owners</h2>
          </section>
          <section>
            <p>Own a property that you want to sell or rent out? SwiftRealty provides a user-friendly login system for property owners to easily list their properties, set up appointments with potential buyers or tenants, and manage their listings effortlessly.
            </p>
          </section>
        </div>
        <div className={style.serv} id={style.client}>
          <section>
            <p>On the hunt for your next home? Look no further than SwiftRealty. Our platform allows clients to browse through a wide selection of properties available for rent or purchase, schedule appointments to view the properties, and connect with property owners seamlessly.
            </p>
          </section>
          <section>
            <h2>For Property Seekers</h2>
          </section>
        </div>

        <div className={style.serv} id={style.offer}>
          <h2>What We Offer</h2>
          <p>- Simple property listing process.<br />
            - Direct communication with interested customers.<br />
            - Appointment arrangement feature to schedule viewings.
          </p>
        </div>

        <section id={style.btns}>
          <section>
            <h3>Get Started</h3>
            <p>Don't miss out on the opportunity to experience the convenience of SwiftRealty. Sign up now to unlock a world of possibilities in property management.
            </p>
          </section>
          <section >
            <button><a href="/login">Login</a></button>
            <button><a href="/signup">Sign-up</a></button>
          </section>
        </section>
      </div>
    </div >


  </div >

}

export default Home;