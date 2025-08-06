const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/jobportal', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB for seeding'))
.catch(err => console.error('MongoDB connection error:', err));

// Job Schema (same as in index.js)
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

// Sample job data
const sampleJobs = [
  {
    jobTitle: 'Full Stack Developer',
    companyName: 'Amazon',
    location: 'Chennai',
    jobType: 'Full-time',
    salaryRange: '12LPA',
    jobDescription: 'We are looking for a skilled Full Stack Developer to join our team. You will be responsible for developing and maintaining web applications using modern technologies.',
    requirements: '3+ years of experience in React, Node.js, and MongoDB. Strong understanding of JavaScript, HTML, and CSS. Experience with RESTful APIs and Git.',
    responsibilities: 'Develop and maintain web applications, collaborate with cross-functional teams, write clean and maintainable code, participate in code reviews.',
    applicationDeadline: new Date('2024-02-15')
  },
  {
    jobTitle: 'Node.js Developer',
    companyName: 'Tesla',
    location: 'Mumbai',
    jobType: 'Full-time',
    salaryRange: '10LPA',
    jobDescription: 'Join our dynamic team as a Node.js Developer. You will work on building scalable backend services and APIs.',
    requirements: '2+ years of experience with Node.js, Express, and MongoDB. Knowledge of RESTful APIs and microservices architecture.',
    responsibilities: 'Design and implement backend services, optimize application performance, work with databases, collaborate with frontend developers.',
    applicationDeadline: new Date('2024-02-20')
  },
  {
    jobTitle: 'UX/UI Designer',
    companyName: 'Microsoft',
    location: 'Bangalore',
    jobType: 'Full-time',
    salaryRange: '8LPA',
    jobDescription: 'We are seeking a creative UX/UI Designer to create beautiful and functional user interfaces for our products.',
    requirements: '2+ years of experience in UX/UI design, proficiency in Figma, Adobe Creative Suite, and prototyping tools.',
    responsibilities: 'Create user-centered designs, conduct user research, create wireframes and prototypes, collaborate with development teams.',
    applicationDeadline: new Date('2024-02-25')
  },
  {
    jobTitle: 'React Developer',
    companyName: 'Swiggy',
    location: 'Delhi',
    jobType: 'Contract',
    salaryRange: '15LPA',
    jobDescription: 'Join our frontend team as a React Developer. You will build responsive and interactive user interfaces.',
    requirements: '3+ years of experience with React, Redux, and modern JavaScript. Experience with TypeScript and testing frameworks.',
    responsibilities: 'Develop React components, implement state management, write unit tests, optimize application performance.',
    applicationDeadline: new Date('2024-03-01')
  },
  {
    jobTitle: 'Python Developer',
    companyName: 'Google',
    location: 'Hyderabad',
    jobType: 'Full-time',
    salaryRange: '18LPA',
    jobDescription: 'We are looking for a Python Developer to work on data processing and machine learning projects.',
    requirements: '4+ years of experience with Python, Django, and data processing libraries. Experience with machine learning frameworks.',
    responsibilities: 'Develop data processing pipelines, implement machine learning models, optimize algorithms, collaborate with data scientists.',
    applicationDeadline: new Date('2024-03-05')
  },
  {
    jobTitle: 'DevOps Engineer',
    companyName: 'Netflix',
    location: 'Chennai',
    jobType: 'Full-time',
    salaryRange: '20LPA',
    jobDescription: 'Join our DevOps team to manage and optimize our cloud infrastructure and deployment processes.',
    requirements: '3+ years of experience with AWS, Docker, Kubernetes, and CI/CD pipelines. Knowledge of monitoring and logging tools.',
    responsibilities: 'Manage cloud infrastructure, automate deployment processes, monitor system performance, implement security best practices.',
    applicationDeadline: new Date('2024-03-10')
  },
  {
    jobTitle: 'Mobile App Developer',
    companyName: 'Uber',
    location: 'Mumbai',
    jobType: 'Part-time',
    salaryRange: '6LPA',
    jobDescription: 'We are seeking a Mobile App Developer to create native and cross-platform mobile applications.',
    requirements: '2+ years of experience with React Native or Flutter. Knowledge of mobile app development best practices.',
    responsibilities: 'Develop mobile applications, optimize app performance, implement new features, collaborate with design team.',
    applicationDeadline: new Date('2024-03-15')
  },
  {
    jobTitle: 'Data Scientist',
    companyName: 'Facebook',
    location: 'Bangalore',
    jobType: 'Full-time',
    salaryRange: '25LPA',
    jobDescription: 'Join our data science team to analyze large datasets and build predictive models.',
    requirements: '3+ years of experience with Python, R, and machine learning libraries. Strong statistical and analytical skills.',
    responsibilities: 'Analyze large datasets, build predictive models, create data visualizations, present findings to stakeholders.',
    applicationDeadline: new Date('2024-03-20')
  }
];

// Seed the database
async function seedDatabase() {
  try {
    // Clear existing data
    await Job.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample data
    const insertedJobs = await Job.insertMany(sampleJobs);
    console.log(`Successfully inserted ${insertedJobs.length} sample jobs`);

    // Close the connection
    mongoose.connection.close();
    console.log('Database seeding completed');
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
}

// Run the seeding
seedDatabase(); 