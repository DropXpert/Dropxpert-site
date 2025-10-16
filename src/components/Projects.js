import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import VanillaTilt from 'vanilla-tilt';

const Projects = () => {
  useEffect(() => {
    const cards = document.querySelectorAll('.project-card');
    if (!cards.length) {
      return undefined;
    }

    VanillaTilt.init(cards, {
      max: 8,
      speed: 400,
      glare: true,
      'max-glare': 0.25,
      scale: 1.02,
    });

    return () => {
      cards.forEach((card) => card.vanillaTilt?.destroy());
    };
  }, []);

  return (
    <section className="py-5" id="projects">
      <div className="container px-5 my-5">
        <div className="text-center mb-5 revealable" data-animate="fade-up">
          <h2 className="fw-bolder">Selected Work</h2>
          <p className="lead">AI and automation tools for Web3 projects. More projects are in progress.</p>
        </div>
        <div className="row gx-4 projects-grid">
          {/* X Bot Project */}
          <div className="col mb-5 revealable" data-animate="fade-up">
            <div className="project-card h-100">
              <div className="project-badge">Featured</div>
              <div className="icon"><i className="bi bi-twitter-x" /></div>
              <h3 className="h5">X Bot DropXpert</h3>
              <p className="mb-3">AI-powered automation for Twitter growth: targeted user scraping, smart engagement, and keyword-driven outreach.</p>
              <div className="mb-3 small text-uppercase text-muted">AI | Automation | Chrome Extension | Twitter</div>
              <div className="d-flex flex-wrap gap-2">
                <Link className="btn btn-web3-primary btn-sm" to="/xbot">
                  View
                </Link>
                <a
                  className="btn btn-web3-secondary btn-sm"
                  href="https://chromewebstore.google.com/detail/x-bot-dropxpert/pedcbglgoilbgkndbmooahkpiplfgcad"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="bi bi-box-arrow-up-right me-1" />Chrome Web Store
                </a>
              </div>
            </div>
          </div>

          {/* GitHub Profile */}
          <div className="col mb-5 revealable" data-animate="fade-up" style={{ transitionDelay: '120ms' }}>
            <div className="project-card h-100">
              <div className="icon"><i className="bi bi-github" /></div>
              <h3 className="h5">GitHub Profile</h3>
              <p className="mb-3">Explore my repositories, code samples, and experiments across AI and automation.</p>
              <div className="mb-3 small text-uppercase text-muted">Code | Repos | Open Source</div>
              <div className="d-flex gap-2">
                <a className="btn btn-web3-primary btn-sm" href="https://github.com/DropXpert" target="_blank" rel="noreferrer">
                  View GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Live Twitter Engagement Engine */}
          <div className="col mb-5 revealable" data-animate="fade-up" style={{ transitionDelay: '240ms' }}>
            <div className="project-card h-100">
              <div className="icon"><i className="bi bi-lightning-charge" /></div>
              <h3 className="h5">Live Twitter Engagement Engine</h3>
              <p className="mb-3">A production automation stack that keeps brands visible on X around the clock with human-sounding replies and tight safety rails.</p>
              <ul className="project-list mb-3">
                <li>Monitors 11 priority profiles in real time with Playwright sessions</li>
                <li>Scores, de-duplicates, and queues fresh tweets for instant action</li>
                <li>Groq LLM drafting with tuned prompts + resilient fallback copy</li>
                <li>Daily quotas, probability gates, and auth checks to protect brand voice</li>
              </ul>
              <div className="mb-3 small text-uppercase text-muted">Automation | AI Copy | Playwright | Observability</div>
              <div className="d-flex flex-wrap gap-2">
                <Link className="btn btn-web3-primary btn-sm" to="/engine">
                  View Case Study
                </Link>
                <a className="btn btn-web3-secondary btn-sm" href="https://t.me/DropXpert5" target="_blank" rel="noreferrer">
                  <i className="bi bi-telegram me-1" />Buy via Telegram
                </a>
              </div>
            </div>
          </div>

          {/* More projects soon */}
          <div className="col mb-5 revealable" data-animate="fade-up" style={{ transitionDelay: '360ms' }}>
            <div className="project-card h-100">
              <div className="icon"><i className="bi bi-stars" /></div>
              <h3 className="h5">More projects soon</h3>
              <p className="mb-3">New AI and automation tools for Web3 are in progress. Check back for updates.</p>
              <div className="mb-3 small text-uppercase text-muted">Web3 | AI | Automation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
