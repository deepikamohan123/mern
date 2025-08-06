const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb+srv://deepika:deepika123@cluster0.hgmly.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Job Schema
const jobSchema = new mongoose.Schema({
  jobTitle: {
    type: String,
    required: true
  },
  companyName: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  jobType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
    required: true
  },
  salaryRange: {
    type: String,
    required: true
  },
  jobDescription: {
    type: String,
    required: true
  },
  requirements: {
    type: String,
    required: true
  },
  responsibilities: {
    type: String,
    required: true
  },
  applicationDeadline: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Job = mongoose.model('Job', jobSchema);

// Routes

// GET all jobs with filters
app.get('/api/jobs', async (req, res) => {
  try {
    const { jobTitle, location, jobType, salaryMin, salaryMax } = req.query;
    
    let filter = {};
    
    if (jobTitle && jobTitle.trim()) {
      // Escape special regex characters
      const escapedJobTitle = jobTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.jobTitle = { $regex: escapedJobTitle, $options: 'i' };
    }
    
    if (location && location.trim()) {
      // Escape special regex characters
      const escapedLocation = location.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.location = { $regex: escapedLocation, $options: 'i' };
    }
    
    if (jobType && jobType.trim()) {
      filter.jobType = jobType.trim();
    }
    
    // Get all jobs first, then filter by salary range in JavaScript
    let jobs = await Job.find(filter).sort({ createdAt: -1 });
    
    // Filter by salary range if provided
    if (salaryMin || salaryMax) {
      jobs = jobs.filter(job => {
        // Parse the salary range string (e.g., "50000 - 80000")
        const salaryRange = job.salaryRange;
        const match = salaryRange.match(/(\d+)\s*-\s*(\d+)/);
        
        if (!match) return true; // If we can't parse, include the job
        
        const jobMinSalary = parseInt(match[1]);
        const jobMaxSalary = parseInt(match[2]);
        
        // Check if the job's salary range overlaps with the filter range
        const filterMin = salaryMin ? parseInt(salaryMin) : 0;
        const filterMax = salaryMax ? parseInt(salaryMax) : Number.MAX_SAFE_INTEGER;
        
        // Job salary range overlaps with filter range if:
        // jobMin <= filterMax AND jobMax >= filterMin
        return jobMinSalary <= filterMax && jobMaxSalary >= filterMin;
      });
    }
    
    res.json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ message: error.message });
  }
});

// POST new job
app.post('/api/jobs', async (req, res) => {
  try {
    const job = new Job(req.body);
    const savedJob = await job.save();
    res.status(201).json(savedJob);
  } catch (error) {
    console.error('Job creation error:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: validationErrors 
      });
    }
    
    // Handle other errors
    res.status(400).json({ message: error.message });
  }
});

// GET job by ID
app.get('/api/jobs/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT update job
app.put('/api/jobs/:id', async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE job
app.delete('/api/jobs/:id', async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 