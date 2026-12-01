import React, { useState } from 'react';

const OLTForm = () => {
  const [formData, setFormData] = useState({
    OLT_IP: '',
    OA_Name: '',
    dateOfInstallation: '',
    franchisee_Name: '',
    located_at: 'BSNL premises',
    REM_ID: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <>
      <div>
        <h1>Add New OLT</h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="OLT_IP">OLT IP</label>
            <input
              id="OLT_IP"
              type="text"
              name="OLT_IP"
              value={formData.OLT_IP}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="OA_Name">OA Name</label>
            <input
              id="OA_Name"
              type="text"
              name="OA_Name"
              value={formData.OA_Name}
              onChange={handleChange}
              maxLength={3}
              required
            />
          </div>

          <div>
            <label htmlFor="dateOfInstallation">Date of Installation</label>
            <input
              id="dateOfInstallation"
              type="date"
              name="dateOfInstallation"
              value={formData.dateOfInstallation}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="franchisee_Name">Franchisee Name</label>
            <input
              id="franchisee_Name"
              type="text"
              name="franchisee_Name"
              value={formData.franchisee_Name}
              onChange={handleChange}
              maxLength={50}
              required
            />
          </div>

          <div>
            <label htmlFor="located_at">Located At</label>
            <select
              id="located_at"
              name="located_at"
              value={formData.located_at}
              onChange={handleChange}
            >
              <option value="BSNL premises">BSNL premises</option>
              <option value="Own premises">Own premises</option>
            </select>
          </div>

          <div>
            <label htmlFor="REM_ID">REM ID</label>
            <input
              id="REM_ID"
              type="text"
              name="REM_ID"
              value={formData.REM_ID}
              onChange={handleChange}
              maxLength={30}
              required
            />
          </div>

          <button type="submit">Save</button>
        </form>
      </div>
    </>
  );
};

export default OLTForm;