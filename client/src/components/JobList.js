import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './JobList.css';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    jobTitle: '',
    location: '',
    jobType: '',
    salaryMin: 10000,
    salaryMax: 200000
  });

  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      // Add filters to query parameters
      if (filters.jobTitle) params.append('jobTitle', filters.jobTitle);
      if (filters.location) params.append('location', filters.location);
      if (filters.jobType) params.append('jobType', filters.jobType);
      if (filters.salaryMin) params.append('salaryMin', filters.salaryMin);
      if (filters.salaryMax) params.append('salaryMax', filters.salaryMax);

      const response = await axios.get(`http://localhost:5000/api/jobs?${params}`);
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Listen for new jobs (simple polling for now)
  useEffect(() => {
    const interval = setInterval(() => {
      fetchJobs();
    }, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, [fetchJobs]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSalaryChange = (e) => {
    const { name, value } = e.target;
    const numValue = parseInt(value);
    
    setFilters(prev => {
      const newFilters = {
        ...prev,
        [name]: numValue
      };
      
      // Ensure min doesn't exceed max and vice versa
      if (name === 'salaryMin' && numValue > prev.salaryMax) {
        newFilters.salaryMax = numValue;
      } else if (name === 'salaryMax' && numValue < prev.salaryMin) {
        newFilters.salaryMin = numValue;
      }
      
      return newFilters;
    });
  };

  const getCompanyLogo = (companyName) => {
    const firstLetter = companyName.charAt(0).toUpperCase();
    return firstLetter;
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const jobDate = new Date(date);
    const diffTime = Math.abs(now - jobDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '24h Ago';
    if (diffDays < 7) return `${diffDays}d Ago`;
    return `${Math.floor(diffDays / 7)}w Ago`;
  };

  const clearFilters = () => {
    setFilters({
      jobTitle: '',
      location: '',
      jobType: '',
      salaryMin: 10000,
      salaryMax: 200000
    });
  };

  const formatSalary = (amount) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`;
    } else {
      return `₹${(amount / 1000).toFixed(0)}k`;
    }
  };

  return (
    <div className="job-list-container">
      {/* Navigation Header */}
      <nav className="navbar">
        <div className="nav-logo">
          <div className="logo-icon">J</div>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/" className="nav-link">Find Jobs</Link>
          <Link to="/" className="nav-link">Find Talents</Link>
          <Link to="/" className="nav-link">About us</Link>
          <Link to="/" className="nav-link">Testimonials</Link>
        </div>
        <Link to="/create" className="create-jobs-btn">Create Jobs</Link>
      </nav>

      {/* Search and Filter Section */}
      <div className="search-filter-section">
        <div className="search-bar">
          <i className="search-icon">🔍</i>
          <input
            type="text"
            placeholder="Search By Job Title, Role"
            name="jobTitle"
            value={filters.jobTitle}
            onChange={handleFilterChange}
          />
        </div>
        
        <div className="filter-dropdown">
          <i className="location-icon">📍</i>
          <select
            name="location"
            value={filters.location}
            onChange={handleFilterChange}
          >
            <option value="">Preferred Location</option>
            <option value="Chennai">Chennai</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
          </select>
        </div>

        <div className="filter-dropdown">
          <i className="job-type-icon">👤</i>
          <select
            name="jobType"
            value={filters.jobType}
            onChange={handleFilterChange}
          >
            <option value="">Job type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        <div className="salary-filter">
          <span>Salary Range</span>
          <div className="salary-range">
            <input
              type="range"
              min="10000"
              max="200000"
              step="10000"
              name="salaryMin"
              value={filters.salaryMin}
              onChange={handleSalaryChange}
              className="salary-slider"
            />
            <span className="salary-text">{formatSalary(filters.salaryMin)} - {formatSalary(filters.salaryMax)}</span>
          </div>
        </div>

        <button onClick={clearFilters} className="clear-filters-btn">
          Clear Filters
        </button>
      </div>

      {/* Job Cards Grid */}
      <div className="jobs-grid">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading jobs...</p>
          </div>
        ) : jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job._id} className="job-card">
              <div className="job-card-header">
                <div className="company-logo">
                  {getCompanyLogo(job.companyName)}
                </div>
                <div className="time-badge">
                  {formatTimeAgo(job.createdAt)}
                </div>
              </div>
              
              <h3 className="job-title">{job.jobTitle}</h3>
              
              <div className="job-details">
                <span className="detail-item">
                  <i className="detail-icon">👤</i>
                  {job.jobType === 'Full-time' ? '2+1-3 yr Exp' : '1-3 yr Exp'}
                </span>
                <span className="detail-item">
                  <i className="detail-icon">🏢</i>
                  {job.location}
                </span>
                <span className="detail-item">
                  <i className="detail-icon">💰</i>
                  {job.salaryRange}
                </span>
              </div>
              
              <p className="job-description">
                {job.jobDescription.length > 100 
                  ? `${job.jobDescription.substring(0, 100)}...` 
                  : job.jobDescription}
              </p>
              
              <button className="apply-btn">Apply Now</button>
            </div>
          ))
        ) : (
          <div className="no-jobs">
            <p>No jobs found matching your criteria.</p>
            <Link to="/create" className="create-first-job-btn">Create Job</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobList; 