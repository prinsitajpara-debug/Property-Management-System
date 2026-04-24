import React, { useState, useEffect } from 'react';
import axios from 'axios';
import style from './Property.module.css';

const AdminPropList = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get('http://localhost:5000/propertyList');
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
  }, []); // Added dependency array to avoid unnecessary re-fetching

  const handleVerifyClick = async (propertyId) => {
    const confirm = window.confirm('Are you sure all property details are correct?');
    if (confirm) {
      try {
        await axios.put(`http://localhost:5000/propertyList/${propertyId}`);
        setProperties(prevProperties =>
          prevProperties.map(property =>
            property._id === propertyId ? { ...property, prop_details: 'verified' } : property
          )
        );
        alert('Property status updated to verified');
      } catch (err) {
        alert('Error updating property status');
      }
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (properties.length === 0) return <div>No properties found</div>;

  return (
    <div className={style.propertylist}>
      {properties.map((property) => (
        <div key={property._id} className={style.propertycard}>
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
          <p>Property Details: {property.prop_details}</p>
          <div className={style.propertyimages}>
            {property.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Property ${index}`}
                className={style.propertyimage}
              />
            ))}
          </div>
          {property.prop_details !== 'verified' && (
            <button onClick={() => handleVerifyClick(property._id)}>Verify Property</button>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminPropList;
