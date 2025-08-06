import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import JobList from './components/JobList';
import JobCreate from './components/JobCreate';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<JobList />} />
          <Route path="/create" element={<JobCreate />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
