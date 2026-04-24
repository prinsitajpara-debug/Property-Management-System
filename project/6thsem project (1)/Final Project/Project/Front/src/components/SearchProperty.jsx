import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import style from './SearchProperty.module.css';

const SearchProperty = () => {
  const [selectedOption, setSelectedOption] = useState('all');
  const [inputValue, setInputValue] = useState('');
  const [inputValue2, setInputValue2] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useState(null);

  const handleOptionChange = (e) => {
    setSelectedOption(e.target.value);
    setInputValue('');
    setInputValue2('');
    setError('');
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleInputChange2 = (e) => {
    setInputValue2(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedOption === 'rent' && !inputValue) {
      setError('Rent amount is required');
      return;
    }

    if (selectedOption === 'sell' && !inputValue) {
      setError('Sell amount is required');
      return;
    }

    if (selectedOption === 'rentSell' && (!inputValue || !inputValue2)) {
      setError('Both rent amount and sell amount are required');
      return;
    }

    if (selectedOption === 'location' && !inputValue) {
      setError('Location selection is required');
      return;
    }

    if (selectedOption === 'propertyType' && !inputValue) {
      setError('Property type selection is required');
      return;
    }

    setSearchParams({
      type: selectedOption,
      value1: selectedOption === 'rent' || selectedOption === 'sell' || selectedOption === 'rentSell' ? Number(inputValue) : inputValue,
      value2: selectedOption === 'rentSell' ? Number(inputValue2) : undefined,
    });
  };

  useEffect(() => {
    const fetchProperties = async () => {
      if (!searchParams) return;

      try {
        const response = await axios.post('http://localhost:5000/search', searchParams);
        const propertiesWithFixedImages = response.data.map(property => ({
          ...property,
          images: property.images.map(image => `http://localhost:5000/${image.replace(/\\/g, '/')}`)
        }));
        setResults(propertiesWithFixedImages);
        setError('');
      } catch (error) {
        console.log(error);
      }
    };

    fetchProperties();
  }, [searchParams]);

  const handleScheduleClick = (ownerEmail) => {
    localStorage.setItem('ownerEmail', ownerEmail);
  };

  const renderSecondInput = () => {
    switch (selectedOption) {
      case 'rent':
        return (
          <div>
            <input type="number" placeholder="Enter rent amount" value={inputValue} onChange={handleInputChange} />
            <p>(Property rent below entered amount will be shown)</p>
          </div>
        );
      case 'sell':
        return (
          <div>
            <input type="number" placeholder="Enter sell amount" value={inputValue} onChange={handleInputChange} />
            <p>Property sell amount below entered amount will be shown</p>
          </div>
        );
      case 'propertyType':
        return (
          <select className={style.subopt} value={inputValue} onChange={handleInputChange}>
            <option value="">Select property type</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
            <option value="Flat">Flat</option>
            <option value="Bungalow">Bungalow</option>
          </select>
        );
      case 'location':
        return (
          <select className={style.subopt} value={inputValue} onChange={handleInputChange}>
            <option value="">Select location</option>
            <option value="Surat">Surat</option>
            <option value="Ahmedabad">Ahmedabad</option>
            <option value="Vadodara">Vadodara</option>
            <option value="Rajkot">Rajkot</option>
          </select>
        );
      case 'rentSell':
        return (
          <>
            <input type="number" placeholder="Enter rent amount" value={inputValue} onChange={handleInputChange} />
            <input type="number" placeholder="Enter sell amount" value={inputValue2} onChange={handleInputChange2} />
            <p>(Property rent/sell amount below entered amount will be shown)</p>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <form id={style.bbb} onSubmit={handleSubmit}>
        <select id={style.opt} value={selectedOption} onChange={handleOptionChange}>
          <option value="all">All</option>
          <option value="rent">By Rent Amount</option>
          <option value="sell">By Sell Amount</option>
          <option value="location">By Location</option>
          <option value="propertyType">By Property Type</option>
          <option value="rentSell">By Rent/Sell Amount</option>
        </select>
        {selectedOption !== 'all' && renderSecondInput()}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button id={style.searchbtn} type="submit">Search</button>
      </form>
      <div id={style.res}>
        {results.length > 0 ? (
          <div id={style.results}>
            {results.map((result, index) => (
              <div key={index} id={style.resultItem}>
                <div id={style.tony}>
                  <h3>{result.propertyType}</h3>
                  <p>Location: {result.location}</p>
                  <p>Transaction Type: {result.transactionType}</p>
                  <p>Rent Amount: {result.rentAmount}</p>
                  <p>Sell Amount: {result.sellAmount}</p>
                  <p>Status: {result.status}</p>
                  <p>Owner Email: {result.ownerEmail}</p>
                  <p>Owner Contact No: {result.ownerContactNo}</p>
                  <p>City: {result.city}</p>
                  <p>Property Status: {result.prop_details}</p>
                  <button id={style.schedule} onClick={() => handleScheduleClick(result.ownerEmail)}><a href="/appointment">Schedule Appointment</a></button>
                </div>
                {result.images && result.images.length > 0 && (
                  <div id={style.stark}>
                    {/* <p>Images:</p> */}
                    {result.images.map((image, imgIndex) => (
                      <img key={imgIndex} src={image} alt="Property" style={{ width: "200px", height: "200px" }} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p>No results found</p>
        )}
      </div>
    </div>
  );
};

export default SearchProperty;
