import React, { useState, useEffect } from 'react';

function Form() {
  const [formData, setFormData] = useState({
    title: '',
    firstName: '',
    lastName: '',
    jobTitle: '',
    designationLevel: '',
    company: '',
    email: '',
    confirmEmail: '',
    mobileNumber: '',
    country: '',
    address: '',
    zipCode: '',
    city: '',
    stateProvince: '',
    countryOfResidence: '',
    nationality: '',
    companyLineOfBusiness: '',
    solutions: [],
  });

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [updatesAccepted, setUpdatesAccepted] = useState(false);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const countries = [
    "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Iceland", "Afghanistan", "Albania", "Algeria",
    // Add more countries as needed
  ];

  useEffect(() => {
    setFilteredCountries(countries);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prevState => {
        const newSolutions = checked
          ? [...prevState.solutions, value]
          : prevState.solutions.filter(item => item !== value);
        return { ...prevState, solutions: newSolutions };
      });
    } else if (name === 'country') {
      const filterValue = value.toLowerCase();
      setFormData(prevState => ({ ...prevState, [name]: value }));
      setFilteredCountries(countries.filter(country => country.toLowerCase().startsWith(filterValue)));
    } else {
      setFormData(prevState => ({ ...prevState, [name]: value }));
    }
  };

  const handleTermsChange = (e) => {
    setTermsAccepted(e.target.checked);
  };

  const handleUpdatesChange = (e) => {
    setUpdatesAccepted(e.target.checked);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email !== formData.confirmEmail) {
      alert('Email and Confirm Email must match');
      return;
    }
    if (!termsAccepted) {
      alert('You must accept the Terms and Conditions');
      return;
    }
    console.log('Form submitted:', formData);
    alert('Form submitted successfully!');
  };

  const handleClear = (e) => {
    e.preventDefault();
    setFormData({
      title: '',
      firstName: '',
      lastName: '',
      jobTitle: '',
      designationLevel: '',
      company: '',
      email: '',
      confirmEmail: '',
      mobileNumber: '',
      country: '',
      address: '',
      zipCode: '',
      city: '',
      stateProvince: '',
      countryOfResidence: '',
      nationality: '',
      companyLineOfBusiness: '',
      solutions: [],
    });
    setTermsAccepted(false);
    setUpdatesAccepted(false);
    setFilteredCountries(countries);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Title:</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>First Name:</label>
          <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Last Name:</label>
          <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Job Title:</label>
          <input type="text" name="jobTitle" value={formData.jobTitle} onChange={handleChange} style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Designation Level:</label>
          <input type="text" name="designationLevel" value={formData.designationLevel} onChange={handleChange} style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Company:</label>
          <input type="text" name="company" value={formData.company} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Email Address:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Confirm Email Address:</label>
          <input type="email" name="confirmEmail" value={formData.confirmEmail} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Mobile Number:</label>
          <input type="text" name="mobileNumber" value={formData.mobileNumber} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Country (where company is based):</label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleChange}
            list="countryList"
            style={{ width: '100%', padding: '5px' }}
            required
          />
          <datalist id="countryList">
            {filteredCountries.map((country, index) => (
              <option key={index} value={country} />
            ))}
          </datalist>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Address:</label>
          <input type="text" name="address" value={formData.address} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Zip or Postal Code:</label>
          <input type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>City:</label>
          <input type="text" name="city" value={formData.city} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>State or Province:</label>
          <input type="text" name="stateProvince" value={formData.stateProvince} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Country of Residence:</label>
          <input type="text" name="countryOfResidence" value={formData.countryOfResidence} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Nationality:</label>
          <input type="text" name="nationality" value={formData.nationality} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>My company's main activity is:</label>
          <input type="text" name="companyLineOfBusiness" value={formData.companyLineOfBusiness} onChange={handleChange} required style={{ width: '100%', padding: '5px' }} />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>I am interested to source the following solutions/products?</label>
          <label><input type="checkbox" name="solutions" value="Food & Beverages" onChange={handleChange} /> Food & Beverages</label>
          <label><input type="checkbox" name="solutions" value="Cleaning & Household" onChange={handleChange} /> Cleaning & Household</label>
          <label><input type="checkbox" name="solutions" value="Hair Care" onChange={handleChange} /> Hair Care</label>
          <label><input type="checkbox" name="solutions" value="Stationery & School Supplies" onChange={handleChange} /> Stationery & School Supplies</label>
          <label><input type="checkbox" name="solutions" value="Medical Supplies" onChange={handleChange} /> Medical Supplies</label>
          <label><input type="checkbox" name="solutions" value="Health, Wellness & Over the counter (OTC)" onChange={handleChange} /> Health, Wellness & Over the counter (OTC)</label>
          <label><input type="checkbox" name="solutions" value="Beauty & Personal Care" onChange={handleChange} /> Beauty & Personal Care</label>
          <label><input type="checkbox" name="solutions" value="Personal Accessories" onChange={handleChange} /> Personal Accessories</label>
          <label><input type="checkbox" name="solutions" value="Auto Care" onChange={handleChange} /> Auto Care</label>
          <label><input type="checkbox" name="solutions" value="Paper & Plastic" onChange={handleChange} /> Paper & Plastic</label>
          <label><input type="checkbox" name="solutions" value="Brand Development & Services" onChange={handleChange} /> Brand Development & Services</label>
          <label><input type="checkbox" name="solutions" value="Other" onChange={handleChange} /> Other</label>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>
            <input type="checkbox" checked={termsAccepted} onChange={handleTermsChange} />
            I have read and accept the Terms and Conditions, Privacy Policy and consent that: Visitors under the age of 21 will not be admitted, and admission to the exhibition is restricted to trade and business professionals only.
          </label>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>
            <input type="checkbox" checked={updatesAccepted} onChange={handleUpdatesChange} />
            Would you like to receive updates about PLME-EXPO MIDDLE EAST and future events provided by Informa and Dubai World Trade Centre? Your details will not be shared with third parties. You accept that your information will be used in accordance with our Privacy Policy, and that you may withdraw your consent to receive communications from us at any time.
          </label>
        </div>
        <button type="button" onClick={handleClear} style={{ padding: '10px 20px', marginRight: '10px' }}>Clear</button>
        <button type="submit" style={{ padding: '10px 20px' }}>Submit</button>
      </form>
    </div>
  );
}

export default Form;