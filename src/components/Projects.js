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
          <div className="col mb-5">
            <div className="project-card h-100">
              <div className="project-badge">Featured</div>
              <div className="icon"><i className="bi bi-twitter-x"></i></div>
              <h3 className="h5">X Bot DropXpert</h3>
              <p className="mb-3">AI-powered automation for Twitter growth: targeted user scraping, smart engagement, and keyword-driven outreach.</p>
              <div className="mb-3 small text-uppercase text-muted">AI • Automation • Chrome Extension • Twitter</div>
              <div className="d-flex flex-wrap gap-2">
                <a className="btn btn-web3-primary btn-sm" href="/xbot">View</a>
                <a className="btn btn-web3-secondary btn-sm" href="https://chromewebstore.google.com/detail/x-bot-dropxpert/pedcbglgoilbgkndbmooahkpiplfgcad" target="_blank" rel="noreferrer"><i className="bi bi-box-arrow-up-right me-1"></i>Chrome Web Store</a>
                <a className="btn btn-web3-secondary btn-sm" href="https://github.com/DropXpert" target="_blank" rel="noreferrer"><i className="bi bi-github me-1"></i>GitHub</a>
                <a className="btn btn-web3-secondary btn-sm" href="https://x.com/dropxpert5" target="_blank" rel="noreferrer"><i className="bi bi-twitter-x me-1"></i>X</a>
                <a className="btn btn-web3-secondary btn-sm" href="https://t.me/DropXpert5" target="_blank" rel="noreferrer"><i className="bi bi-telegram me-1"></i>Telegram Channel</a>
                <a className="btn btn-web3-secondary btn-sm" href="https://t.me/faiziweb3" target="_blank" rel="noreferrer"><i className="bi bi-telegram me-1"></i>Telegram (Faizi)</a>
              </div>
            </div>
          </div>

          {/* Placeholder Project 1 */}
          <div className="col mb-5">
            <div className="project-card h-100">
              <div className="icon"><i className="bi bi-stars"></i></div>
              <h3 className="h5">Coming Soon</h3>
              <p className="mb-3">A new experiment blending AI assistance with a sleek Web3 UX. Stay tuned.</p>
              <div className="mb-3 small text-uppercase text-muted">AI • Web • UX</div>
              <div className="d-flex gap-2">
                <a className="btn btn-web3-secondary btn-sm" href="#">Preview</a>
              </div>
            </div>
          </div>

          {/* Placeholder Project 2 */}
          <div className="col mb-5">
            <div className="project-card h-100">
              <div className="icon"><i className="bi bi-collection"></i></div>
              <h3 className="h5">Portfolio Toolkit</h3>
              <p className="mb-3">Reusable components and effects I use across projects: neon glows, particles, and tilting cards.</p>
              <div className="mb-3 small text-uppercase text-muted">Components • Design • Effects</div>
              <div className="d-flex gap-2">
                <a className="btn btn-web3-secondary btn-sm" href="#projects">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
