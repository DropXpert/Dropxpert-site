import React from 'react';

const HowItWorks = () => {
  return (
    <section className="py-5" id="how-it-works">
      <div className="container px-5 my-5">
        <div className="text-center mb-5 revealable" data-animate="fade-up">
          <h2 className="fw-bolder">Get Started in 3 Simple Steps</h2>
          <p className="lead fw-normal text-muted mb-0">Start automating your Twitter growth in minutes.</p>
        </div>
        <div className="row gx-4 gy-4 justify-content-center howit-grid">
          {/* Step 1 */}
          <div className="col col-md-4 text-center revealable" data-animate="fade-up">
            <div className="how-it-works-step card-equal h-100">
              <div className="step-number">1</div>
              <h3 className="h5">Install & Authenticate</h3>
              <p className="text-muted">Install the extension from the Chrome Web Store and securely connect your Google account to get started.</p>
            </div>
          </div>
          {/* Step 2 */}
          <div className="col col-md-4 text-center revealable" data-animate="fade-up" style={{ transitionDelay: '120ms' }}>
            <div className="how-it-works-step card-equal h-100">
              <div className="step-number">2</div>
              <h3 className="h5">Choose Your Automation</h3>
              <p className="text-muted">Select a tool: Scrape users for lead lists, engage directly with a user's profile, or find new leads with the keyword engager.</p>
            </div>
          </div>
          {/* Step 3 */}
          <div className="col col-md-4 text-center revealable" data-animate="fade-up" style={{ transitionDelay: '240ms' }}>
            <div className="how-it-works-step card-equal h-100">
              <div className="step-number">3</div>
              <h3 className="h5">Configure & Launch</h3>
              <p className="text-muted">Set your parameters, like keywords or target users, click start, and let the bot handle the rest while you focus on other things.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
