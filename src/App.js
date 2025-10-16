import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './Home';
import PrivacyPolicy from './PrivacyPolicy';
import TermsOfService from './TermsOfService';
import Footer from './components/Footer';
import XBot from './XBot';
import LiveEngine from './LiveEngine';
import SMMServices from './SMMServices';
import IntroAnimation from './components/IntroAnimation';
import logo from './logo.svg';
import './Web3Theme.css';

const HashScrollManager = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      if (pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const id = hash.replace('#', '');
    const scrollToAnchor = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    // Allow the relevant page content to render before scrolling.
    requestAnimationFrame(scrollToAnchor);
  }, [hash, pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <HashScrollManager />
      <IntroAnimation />
      <div className="d-flex flex-column min-vh-100">
        <nav className="navbar navbar-expand-lg web3-navbar">
          <div className="container px-5">
            <Link className="navbar-brand web3-navbar-brand d-flex align-items-center" to="/">
              <img src={logo} alt="FaiziDX Logo" className="brand-logo me-2" />
              <span>FaiziDX</span>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link web3-nav-link" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link web3-nav-link" to="/#projects">
                    Projects
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link web3-nav-link" to="/smm">
                    SMM Services
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link web3-nav-link" to="/#contact">
                    Contact
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link web3-nav-link" to="/#about">
                    About
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <main className="flex-shrink-0">
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Legacy pages remain routable but hidden from navbar */}
            <Route path="/xbot" element={<XBot />} />
            <Route path="/engine" element={<LiveEngine />} />
            {/* New SMM services page */}
            <Route path="/smm" element={<SMMServices />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
