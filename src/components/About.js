import React from 'react';

const About = () => {
  return (
    <section className="py-5" id="about">
      <div className="container px-5 my-5">
        <div className="about-wrapper">
          <div className="about-primary">
            <span className="about-chip">
              <i className="bi bi-stars me-2" />
              DropXpert Founder | Web3 Specialist
            </span>
            <h2 className="about-title">Crafting polished Web3 experiences with measurable impact</h2>
            <p className="lead about-lead">
              I'm Faizi, the builder behind <strong>DropXpert</strong> and a <strong>frontend engineer</strong> who blends high-end UI with
              automation. Over the last <strong>2+ years</strong> I've launched production-ready dashboards, AI-powered growth tools, and
              on-chain communities that scale from MVP to active launch.
            </p>

            <div className="about-highlight">
              <div className="about-highlight-icon">
                <i className="bi bi-cpu" />
              </div>
              <div>
                <h3>Strategy + Execution</h3>
                <p>
                  I combine product thinking, clean code, and community strategy so teams do not just ship features - they ship outcomes.
                  From React frontends to automation pipelines and live community operations, I stay close to the metrics that matter.
                </p>
              </div>
            </div>

            <div className="about-pill-grid">
              <span>React & Next.js</span>
              <span>Design systems</span>
              <span>Automation & AI agents</span>
              <span>Community leadership</span>
              <span>Growth experiments</span>
              <span>Web3 integrations</span>
            </div>
          </div>

          <div className="about-secondary">
            <div className="about-stats-grid">
              <div className="about-stat-card">
                <div className="metric">2.5+</div>
                <div className="label">Years shipping production UI</div>
              </div>
              <div className="about-stat-card">
                <div className="metric">8+</div>
                <div className="label">Automation & AI tools launched</div>
              </div>
              <div className="about-stat-card">
                <div className="metric">6</div>
                <div className="label">Communities activated & managed</div>
              </div>
              <div className="about-stat-card">
                <div className="metric">0 to 1</div>
                <div className="label">Product journeys guided end-to-end</div>
              </div>
            </div>

            <div className="about-contact-card">
              <div className="about-contact-icon">
                <i className="bi bi-telegram" />
              </div>
              <div>
                <h3>Collaborate with me</h3>
                <p>Need a polished Web3 dashboard, automation layer, or launch partner? Let's align on the roadmap.</p>
                <a className="contact-email" href="mailto:dropxpert5@gmail.com">dropxpert5@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
