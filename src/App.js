import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import PrivacyPolicy from './PrivacyPolicy';
import TermsOfService from './TermsOfService';
import Footer from './components/Footer';
import XBot from './XBot';
import './Web3Theme.css';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <nav className="navbar navbar-expand-lg web3-navbar">
          <div className="container px-5">
            <Link className="navbar-brand web3-navbar-brand" to="/">DropXpert</Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation"><span className="navbar-toggler-icon"></span></button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
<ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                <li className="nav-item"><Link className="nav-link web3-nav-link" to="/">Home</Link></li>
                <li className="nav-item"><a className="nav-link web3-nav-link" href="/#about">About</a></li>
                <li className="nav-item"><a className="nav-link web3-nav-link" href="/#services">Services</a></li>
                <li className="nav-item"><a className="nav-link web3-nav-link" href="/#projects">Projects</a></li>
                <li className="nav-item"><a className="nav-link web3-nav-link" href="/#contact">Contact</a></li>
                <li className="nav-item"><Link className="nav-link web3-nav-link" to="/xbot">X Bot</Link></li>
                <li className="nav-item"><Link className="nav-link web3-nav-link" to="/privacy">Privacy</Link></li>
                <li className="nav-item"><Link className="nav-link web3-nav-link" to="/terms">Terms</Link></li>
              </ul>
            </div>
          </div>
        </nav>
        <main className="flex-shrink-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/xbot" element={<XBot />} />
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
