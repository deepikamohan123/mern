import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './JobCreate.css';

const JobCreate = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      // Format the data to match the backend schema
      const jobData = {
        jobTitle: data.jobTitle,
        companyName: data.companyName,
        location: data.location,
        jobType: data.jobType,
        salaryRange: `${data.salaryMin} - ${data.salaryMax}`, // Combine salary fields
        jobDescription: data.jobDescription,
        requirements: data.requirements,
        responsibilities: data.responsibilities,
        applicationDeadline: data.applicationDeadline
      };

      await axios.post('http://localhost:5000/api/jobs', jobData);
      reset();
      
      // Navigate back to job list and force a refresh
      navigate('/', { replace: true });
      
      // Force a page reload to ensure the new job appears
      setTimeout(() => {
        window.location.reload();
      }, 100);
      
    } catch (error) {
      console.error('Error creating job:', error);
      let errorMessage = 'Error creating job. Please try again.';
      
      if (error.response && error.response.data && error.response.data.message) {
        errorMessage = error.response.data.message;
      }
      
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDraft = () => {
    // For now, just navigate back
    navigate('/');
  };

  return (
    <div className="job-create-overlay">
      <div className="job-create-modal">
        <div className="modal-header">
          <h2>Create Job Opening</h2>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="job-form">
          <div className="form-columns">
            {/* Left Column */}
            <div className="form-column">
              <div className="form-group">
                <label htmlFor="jobTitle">Job Title</label>
                <input
                  type="text"
                  id="jobTitle"
                  {...register('jobTitle', { required: 'Job title is required' })}
                  placeholder="Full Stack Developer"
                  className={errors.jobTitle ? 'error' : ''}
                />
                {errors.jobTitle && <span className="error-message">{errors.jobTitle.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="location">Location</label>
                <select
                  id="location"
                  {...register('location', { required: 'Location is required' })}
                  className={errors.location ? 'error' : ''}
                >
                  <option value="">Choose Preferred Location</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Hyderabad">Hyderabad</option>
                </select>
                {errors.location && <span className="error-message">{errors.location.message}</span>}
              </div>

              <div className="form-group">
                <label>Salary Range</label>
                <div className="salary-inputs">
                  <div className="salary-input">
                    <span className="currency">₹</span>
                    <input
                      type="number"
                      {...register('salaryMin', { required: 'Minimum salary is required' })}
                      placeholder="0"
                      className={errors.salaryMin ? 'error' : ''}
                    />
                  </div>
                  <div className="salary-input">
                    <span className="currency">₹</span>
                    <input
                      type="number"
                      {...register('salaryMax', { required: 'Maximum salary is required' })}
                      placeholder="12,00,000"
                      className={errors.salaryMax ? 'error' : ''}
                    />
                  </div>
                </div>
                {(errors.salaryMin || errors.salaryMax) && (
                  <span className="error-message">Salary range is required</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="jobDescription">Job Description</label>
                <textarea
                  id="jobDescription"
                  {...register('jobDescription', { required: 'Job description is required' })}
                  placeholder="Please share a description to let the candidate know more about the job role"
                  rows="4"
                  className={errors.jobDescription ? 'error' : ''}
                />
                {errors.jobDescription && <span className="error-message">{errors.jobDescription.message}</span>}
              </div>
            </div>

            {/* Right Column */}
            <div className="form-column">
              <div className="form-group">
                <label htmlFor="companyName">Company Name</label>
                <input
                  type="text"
                  id="companyName"
                  {...register('companyName', { required: 'Company name is required' })}
                  placeholder="Amazon, Microsoft, Swiggy"
                  className={errors.companyName ? 'error' : ''}
                />
                {errors.companyName && <span className="error-message">{errors.companyName.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="jobType">Job Type</label>
                <select
                  id="jobType"
                  {...register('jobType', { required: 'Job type is required' })}
                  className={errors.jobType ? 'error' : ''}
                >
                  <option value="">Select Job Type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
                {errors.jobType && <span className="error-message">{errors.jobType.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="applicationDeadline">Application Deadline</label>
                <input
                  type="date"
                  id="applicationDeadline"
                  {...register('applicationDeadline', { required: 'Application deadline is required' })}
                  className={errors.applicationDeadline ? 'error' : ''}
                />
                {errors.applicationDeadline && <span className="error-message">{errors.applicationDeadline.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="requirements">Requirements</label>
                <textarea
                  id="requirements"
                  {...register('requirements', { required: 'Requirements are required' })}
                  placeholder="List the key requirements for this position"
                  rows="4"
                  className={errors.requirements ? 'error' : ''}
                />
                {errors.requirements && <span className="error-message">{errors.requirements.message}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="responsibilities">Responsibilities</label>
                <textarea
                  id="responsibilities"
                  {...register('responsibilities', { required: 'Responsibilities are required' })}
                  placeholder="List the key responsibilities for this position"
                  rows="4"
                  className={errors.responsibilities ? 'error' : ''}
                />
                {errors.responsibilities && <span className="error-message">{errors.responsibilities.message}</span>}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="save-draft-btn"
              disabled={isSubmitting}
            >
              <span>Save Draft</span>
              <span className="arrow">↓</span>
            </button>
            <button
              type="submit"
              className="publish-btn"
              disabled={isSubmitting}
            >
              <span>Publish</span>
              <span className="arrow">»</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobCreate; 