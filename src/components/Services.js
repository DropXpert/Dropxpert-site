import React from 'react';

const Services = () => {
  return (
    <section className="py-5" id="services">
      <div className="container px-5 my-5">
        <div className="text-center mb-5">
          <h2 className="fw-bolder">Services</h2>
          <p className="lead">Professional support for Web3 teams and products.</p>
        </div>
        <div className="services-grid">
          <div className="services-grid-item">
            <div className="service-card h-100 p-4 rounded-3">
              <div className="display-6 mb-3"><i className="bi bi-cpu"></i></div>
              <h3 className="h5">AI & Automation Tools</h3>
              <p className="mb-0">Designing and testing efficient automation to scale growth and operations.</p>
            </div>
          </div>
          <div className="services-grid-item">
            <div className="service-card h-100 p-4 rounded-3">
              <div className="display-6 mb-3"><i className="bi bi-rocket"></i></div>
              <h3 className="h5">Project Development</h3>
              <p className="mb-0">Helping shape roadmaps, product flows, and technical execution.</p>
            </div>
          </div>
          <div className="services-grid-item">
            <div className="service-card h-100 p-4 rounded-3">
              <div className="display-6 mb-3"><i className="bi bi-people"></i></div>
              <h3 className="h5">Community Management</h3>
              <p className="mb-0">Structuring community engagement and moderation for sustained growth.</p>
            </div>
          </div>
          <div className="services-grid-item">
            <div className="service-card h-100 p-4 rounded-3">
              <div className="display-6 mb-3"><i className="bi bi-megaphone"></i></div>
              <h3 className="h5">Social Media Management</h3>
              <p className="mb-0">Professional content strategy and account growth across channels.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
