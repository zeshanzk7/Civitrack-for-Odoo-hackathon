import React, { useState } from 'react';
import './ReportForm.css';

function ReportForm({ onSubmit }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    images: [],
    anonymous: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'checkbox') {
      setForm({ ...form, [name]: checked });
    } else if (type === 'file') {
      setForm({ ...form, images: [...files].slice(0, 3) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newIssue = {
      ...form,
      location: { lat: 30.7046, lng: 76.7179 }, // Static for now
      date: new Date().toLocaleDateString(),
      status: 'Reported',
    };
    if (onSubmit) onSubmit(newIssue);
    alert('Issue reported successfully!');
    setForm({ title: '', description: '', category: '', images: [], anonymous: false });
  };

  return (
    <div className="report-form">
      <h2>Report a Civic Issue</h2>
      <form onSubmit={handleSubmit}>
        <label>Title:</label>
        <input type="text" name="title" value={form.title} onChange={handleChange} required />

        <label>Description:</label>
        <textarea name="description" value={form.description} onChange={handleChange} required />

        <label>Category:</label>
        <select name="category" value={form.category} onChange={handleChange} required>
          <option value="">Select Category</option>
          <option value="Roads">Roads</option>
          <option value="Lighting">Lighting</option>
          <option value="Water Supply">Water Supply</option>
          <option value="Cleanliness">Cleanliness</option>
          <option value="Public Safety">Public Safety</option>
          <option value="Obstructions">Obstructions</option>
        </select>

        <label>Upload Images (max 3):</label>
        <input type="file" name="images" accept="image/*" multiple onChange={handleChange} />

        <label>
          <input type="checkbox" name="anonymous" checked={form.anonymous} onChange={handleChange} />
          Report as anonymous
        </label>

        <button type="submit">Submit Report</button>
      </form>
    </div>
  );
}

export default ReportForm;
