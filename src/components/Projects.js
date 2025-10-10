import React, { useEffect } from 'react';

const Projects = () => {
  useEffect(() => {
    try {
      if (window.VanillaTilt) {
        window.VanillaTilt.init(document.querySelectorAll('.project-card'), {
          max: 8,
          speed: 400,
          glare: true,
          'max-glare': 0.25,
          scale: 1.02,
        });
      }
    } catch (e) {}
  }, []);

  return (
    <section className="py-5" id="projects">
      <div className="container px-5 my-5">
        <div className="text-center mb-5 revealable" data-animate="fade-up">
<h2 className="fw-bolder">Selected Work</h2>
          <p className="lead">AI and automation tools for Web3 projects. More projects are in progress.</p>
        </div>
        <div className="row gx-5 row-cols-1 row-cols-md-2 row-cols-lg-3">
          {/* X Bot Project */}
          <div className="col mb-5 revealable" data-animate="fade-up">
            <div className="project-card h-100">
              <div className="project-badge">Featured</div>
              <div className="icon"><i className="bi bi-twitter-x"></i></div>
              <h3 className="h5">X Bot DropXpert</h3>
              <p className="mb-3">AI-powered automation for Twitter growth: targeted user scraping, smart engagement, and keyword-driven outreach.</p>
              <div className="mb-3 small text-uppercase text-muted">AI • Automation • Chrome Extension • Twitter</div>
              <div className="d-flex flex-wrap gap-2">
                <a className="btn btn-web3-primary btn-sm" href="/xbot">View</a>
                <a className="btn btn-web3-secondary btn-sm" href="https://chromewebstore.google.com/detail/x-bot-dropxpert/pedcbglgoilbgkndbmooahkpiplfgcad" target="_blank" rel="noreferrer"><i className="bi bi-box-arrow-up-right me-1"></i>Chrome Web Store</a>
              </div>
            </div>
          </div>

          {/* GitHub Profile */}
          <div className="col mb-5 revealable" data-animate="fade-up" style={{ transitionDelay: '120ms' }}>
            <div className="project-card h-100">
              <div className="icon"><i className="bi bi-github"></i></div>
              <h3 className="h5">GitHub Profile</h3>
              <p className="mb-3">Explore my repositories, code samples, and experiments across AI and automation.</p>
              <div className="mb-3 small text-uppercase text-muted">Code • Repos • Open Source</div>
              <div className="d-flex gap-2">
                <a className="btn btn-web3-primary btn-sm" href="https://github.com/DropXpert" target="_blank" rel="noreferrer">View GitHub</a>
              </div>
            </div>
          </div>

          {/* More projects soon */}
          <div className="col mb-5 revealable" data-animate="fade-up" style={{ transitionDelay: '240ms' }}>
            <div className="project-card h-100">
              <div className="icon"><i className="bi bi-stars"></i></div>
              <h3 className="h5">More projects soon</h3>
              <p className="mb-3">New AI and automation tools for Web3 are in progress. Check back for updates.</p>
              <div className="mb-3 small text-uppercase text-muted">Web3 • AI • Automation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
