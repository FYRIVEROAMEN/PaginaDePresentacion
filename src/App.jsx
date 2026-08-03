import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import VideoPresentation from './pages/VideoPresentation';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/video" element={<VideoPresentation />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;