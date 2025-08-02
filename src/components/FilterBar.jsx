import React from 'react';
import './FilterBar.css';

function FilterBar({ filters, setFilters }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="filter-bar">
      <select name="category" value={filters.category} onChange={handleChange}>
        <option value="">All Categories</option>
        <option value="Roads">Roads</option>
        <option value="Lighting">Lighting</option>
        <option value="Water Supply">Water Supply</option>
        <option value="Cleanliness">Cleanliness</option>
        <option value="Public Safety">Public Safety</option>
        <option value="Obstructions">Obstructions</option>
      </select>

      <select name="status" value={filters.status} onChange={handleChange}>
        <option value="">All Statuses</option>
        <option value="Reported">Reported</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <select name="distance" value={filters.distance} onChange={handleChange}>
        <option value="">All Distances</option>
        <option value="1">1 km</option>
        <option value="3">3 km</option>
        <option value="5">5 km</option>
      </select>

      <input
        type="search"
        name="search"
        placeholder="Search Issues..."
        value={filters.search}
        onChange={handleChange}
      />
    </div>
  );
}

export default FilterBar;
