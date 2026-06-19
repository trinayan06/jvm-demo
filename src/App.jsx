import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import NewsTicker from './components/NewsTicker';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar />
        
        {/* Continuous Announcement News Ticker */}
        <NewsTicker />
        
        {/* Main Content Area containing all sections on Home */}
        <main className="flex-grow">
          <Routes>
            <Route path="/*" element={<Home />} />
          </Routes>
        </main>
        
        {/* Footer Bar */}
        <Footer />
      </div>
    </Router>
  );
}
