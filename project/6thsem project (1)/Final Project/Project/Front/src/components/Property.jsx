import React, { useState, useEffect } from 'react';
import axios from 'axios';
import style from './Property.module.css';

const Property = () => {
  const [userEmail, setUserEmail] = useState('');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingProperty, setUpdatingProperty] = useState(null);
  const [imageFiles, setImageFiles] = useState([]);
  const [updatingImages, setUpdatingImages] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('userEmail');
    setUserEmail(user);
  }, []);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/properties/${userEmail}`);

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
    if (userEmail) {
      fetchProperties();
    }
  }, [userEmail]);

  const handleUpdatePropertyDetails = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`http://localhost:5000/properties/${updatingProperty._id}`, updatingProperty);
      const updatedProperty = response.data;

      // Preserve existing images by keeping them in the property state
      const updatedPropertyWithImages = {
        ...updatedProperty,
        images: updatingProperty.images
      };

      // Normalize image paths to use forward slashes

      setProperties(properties.map(property => property._id === updatingProperty._id ? updatedPropertyWithImages : property));
      setUpdatingProperty(null);

    } catch (err) {
      setError('Error updating property details');
    }
  };


  const handleUpdateImages = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      for (let i = 0; i < imageFiles.length; i++) {
        formData.append('images', imageFiles[i]);
      }
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      };
      const response = await axios.put(`http://localhost:5000/properties/${updatingProperty._id}/images`, formData, config);

      const updatedProperty = {
        ...response.data,
        images: response.data.images.map(image => `http://localhost:5000/${image.replace(/\\/g, '/')}`)
      };
      setProperties(properties.map(property => property._id === updatingProperty._id ? updatedProperty : property));
      setUpdatingProperty(null);
      setImageFiles([]);
    } catch (err) {
      setError('Error updating images');
    }
  };

  const handleDelete = async (property) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this property?");
    if (confirmDelete) {
      try {
        await axios.delete(`http://localhost:5000/properties/${property._id}`);
        setProperties(properties.filter(p => p._id !== property._id));
      } catch (err) {
        setError('Error deleting property');
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdatingProperty({
      ...updatingProperty,
      [name]: value
    });
  };

  const handleImageChange = (e) => {
    setImageFiles([...Array.from(e.target.files)]);
  };

  const updateHandler = (property) => {
    setUpdatingProperty(property);
    setUpdatingImages(false);
  };

  const handleUpdateImagesClick = (property) => {
    setUpdatingProperty(property);
    setImageFiles([]);
    setUpdatingImages(true);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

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
          <p>Owner city: {property.city}</p>
          <p>Property Details:-{property.prop_details}</p>
          <div className={style.propertyimages}>
            {property.images.map((image, index) => (
              <img
                key={index}
                src={image}
                className={style.propertyimage}
              />
            ))}
          </div>
          <button onClick={() => updateHandler(property)}>Update Property Details</button>
          <button onClick={() => handleUpdateImagesClick(property)}>Update Images</button>
          <button onClick={() => handleDelete(property)}>Delete</button>
        </div>
      ))}

      {updatingProperty && (
        <div className={style.updateForm}>
          <h2>{updatingImages ? 'Update Images' : 'Update Property Details'}</h2>
          {!updatingImages && (
            <form onSubmit={handleUpdatePropertyDetails}>
              <label>
                Property Type:
                <input type="text" name="propertyType" value={updatingProperty.propertyType} onChange={handleChange} />
              </label>
              <label>
                Location:
                <input type="text" name="location" value={updatingProperty.location} onChange={handleChange} />
              </label>
              <label>
                Status:
                <select name="status" value={updatingProperty.status} onChange={handleChange}>
                  <option value="available">Available</option>
                  <option value="on rent">On Rent</option>
                </select>
              </label>
              <label>
                Transaction Type:
                <select name="transactionType" value={updatingProperty.transactionType} onChange={handleChange}>
                  <option value="sell">Sell</option>
                  <option value="rent">Rent</option>
                  <option value="sell/rent">Sell/Rent</option>
                </select>
              </label>
              {updatingProperty.transactionType === 'sell' && (
                <label>
                  Sell Amount:
                  <input type="text" name="sellAmount" value={updatingProperty.sellAmount} onChange={handleChange} />
                </label>
              )}
              {updatingProperty.transactionType === 'rent' && (
                <label>
                  Rent Amount:
                  <input type="text" name="rentAmount" value={updatingProperty.rentAmount} onChange={handleChange} />
                </label>
              )}
              {updatingProperty.transactionType === 'sell/rent' && (
                <div>
                  <label>
                    Sell Amount:
                    <input type="text" name="sellAmount" value={updatingProperty.sellAmount} onChange={handleChange} />
                  </label>
                  <label>
                    Rent Amount:
                    <input type="text" name="rentAmount" value={updatingProperty.rentAmount} onChange={handleChange} />
                  </label>
                </div>
              )}
              <label>
                Owner Contact:
                <input type="text" name="ownerContactNo" value={updatingProperty.ownerContactNo} onChange={handleChange} />
              </label>
              <label>
                City:
                <input type="text" name="city" value={updatingProperty.city} onChange={handleChange} />
              </label>
              <button type="submit">Save Property Details</button>
              <button type="button" onClick={() => setUpdatingProperty(null)}>Cancel</button>
            </form>
          )}
          {updatingImages && (
            <form onSubmit={handleUpdateImages}>
              <label>
                Images:
                <input type="file" accept="image/*" multiple onChange={handleImageChange} />
              </label>
              <button type="submit">Save Images</button>
              <button type="button" onClick={() => setUpdatingProperty(null)}>Cancel</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default Property;
