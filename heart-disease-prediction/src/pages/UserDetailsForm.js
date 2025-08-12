import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './UserDetailsForm.css';  // <-- Import your CSS file here

const UserDetailsForm = ({ setUserDetailsComplete }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'M',
    locationType: 'Urban',
    jobType: 'Govt',
    city: '',
    state: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form data if needed
    if (!formData.name || !formData.age) {
      alert('Please fill out all required fields');
      return;
    }
    
    // Save user details to localStorage for persistence
    localStorage.setItem('userDetails', JSON.stringify(formData));
    
    // Set user details complete state
    setUserDetailsComplete(true);
    
    // Navigate to prediction page
    navigate('/predict');
  };

  return (
    <div className="user-details-container">
      <h2>User Details</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" type="text" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} required />
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="M">Male</option>
          <option value="F">Female</option>
        </select>
        <select name="locationType" value={formData.locationType} onChange={handleChange}>
          <option value="Urban">Urban</option>
          <option value="Rural">Rural</option>
        </select>
        <select name="jobType" value={formData.jobType} onChange={handleChange}>
          <option value="Govt">Government</option>
          <option value="Private">Private</option>
        </select>
        <input name="city" type="text" placeholder="City" value={formData.city} onChange={handleChange} required />
        <input name="state" type="text" placeholder="State" value={formData.state} onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default UserDetailsForm;
