import React, { useState, useEffect } from 'react';
import axios from 'axios';
import style from './PropertyList.module.css';
import { Link } from 'react-router-dom';

const PropertyList = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/propertyList`);
        // Replace backslashes with forward slashes in image paths
        const propertiesWithFixedImages = response.data.map(property => ({
          ...property,
          images: property.images.map(image => `http://localhost:5000/${image.replace(/\\/g, '/')}`)
        }));
        setProperties(propertiesWithFixedImages);
        setLoading(false);
      } catch (err) {
        setError('Error fetching properties');
        setLoading(false);
      }
    };

    fetchProperties();
  },);

  const handleScheduleClick = (ownerEmail) => {
    localStorage.setItem('ownerEmail', ownerEmail);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <div id={style.propertylist}>
        {properties.map((property) => (
          <div key={property._id} id={style.propertycard}>
            <div id={style.propertycardinner}>
              <h2>{property.propertyType}</h2>
              <p>Location: {property.location}</p>
              <p>Status: {property.status}</p>
              <p>Transaction Type: {property.transactionType}</p>
              {property.transactionType.includes('rent') && (
                <p>Rent Amount: {property.rentAmount}</p>
              )}
              {property.transactionType.includes('sell') && (
                <p>Sell Amount: {property.sellAmount}</p>
              )}
              <p>Owner Contact: {property.ownerContactNo}</p>
              <p>Owner Email: {property.ownerEmail}</p>
              <p>Owner city: {property.city}</p>
              <p>Property Status:{property.prop_details}</p>
              <button id={style.schedule} onClick={() => handleScheduleClick(property.ownerEmail)}><a href="/appointment">Schedule Appointment</a></button>
            </div>
            <div id={style.propertyimages}>
              {property.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Property ${index}`}
                  style={{ width: "200px", height: "200px" }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default PropertyList;
