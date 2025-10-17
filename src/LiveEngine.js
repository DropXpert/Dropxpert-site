import React from 'react';
import Contact from './components/Contact';
import { usePageMeta } from './seo';

const LiveEngine = () => {
  usePageMeta({
    title: 'Live Twitter Engagement Engine | DropXpert',
    description:
      'Always-on monitoring with AI-crafted replies to keep your brand present, on-message, and safely automated on Twitter/X.',
    canonical: '/engine',
    structuredData: {},
  });

  return (
    <>
      <section className="web3-header py-5 position-relative engine-hero">
        <div className="container px-5 position-relative">
          <div className="row gx-5 align-items-center justify-content-center">
            <div className="col-12 col-lg-10 text-center">
              <div className="my-5 hero-content revealable" data-animate="fade-up">
                <span className="engine-chip">Automation Case Study</span>
                <h1 className="display-5 fw-bolder mb-3">Live Twitter Engagement Engine</h1>
                <p className="lead fw-normal mb-4">
                 Instantly engage with your target audience! Our cutting-edge AI feature tracks your chosen Twitter username 24/7, automatically delivering smart, tailored replies from your account the moment they post. Stay connected, boost engagement, and never miss a beat!
                </p>
                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                  <a className="btn btn-web3-primary btn-lg px-4" href="https://t.me/DropXpert5" target="_blank" rel="noreferrer">
                    <i className="bi bi-telegram me-2" />
                    Buy via Telegram
                  </a>
                  <a className="btn btn-web3-secondary btn-lg px-4" href="#engine-features">
                    Explore Features
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 engine-section" id="engine-features">
        <div className="container px-5 my-5">
          <div className="text-center mb-5 revealable" data-animate="fade-up">
            <h2 className="fw-bolder">Pipeline built for timing + tone</h2>
            <p className="lead">Each module is engineered so the brand shows up fast, on-message, and without risking compliance.</p>
          </div>
          <div className="engine-grid">
            <div className="engine-card revealable" data-animate="fade-up">
              <div className="engine-icon">
                <i className="bi bi-broadcast" />
              </div>
              <h3>Monitoring Core</h3>
              <p>
                Always-on listeners keep priority profiles live so new posts surface in seconds, complete with the context your brand needs to respond with confidence.
              </p>
              <ul>
                <li>Resilient watchers that reopen sessions if anything drops</li>
                <li>Per-account targeting with quick, config-based edits</li>
                <li>Optional snapshots to review high-impact moments</li>
              </ul>
            </div>

            <div className="engine-card revealable" data-animate="fade-up" style={{ transitionDelay: '140ms' }}>
              <div className="engine-icon">
                <i className="bi bi-diagram-3" />
              </div>
              <h3>Smart Triage Queue</h3>
              <p>
                Every find is scored, de-duplicated, and timestamped before it reaches the main handle. Operators see the right conversations first and can reshuffle priorities on the fly.
              </p>
              <ul>
                <li>Smart queue that avoids repeats and keeps a clean history</li>
                <li>Adjustable priorities for campaigns, launches, or VIPs</li>
                <li>Built-in pacing so responses never feel spammy</li>
              </ul>
            </div>

            <div className="engine-card revealable" data-animate="fade-up" style={{ transitionDelay: '280ms' }}>
              <div className="engine-icon">
                <i className="bi bi-chat-dots" />
              </div>
              <h3>Human-Sounding Replies</h3>
              <p>
                An AI reply module drafts concise responses that respect your voice guidelines. If automation pauses, curated fallback copy keeps the cadence steady.
              </p>
              <ul>
                <li>Brand-aligned tone presets with quick tweaks</li>
                <li>Opt-out logic for sensitive or off-brand topics</li>
                <li>Manual handoff whenever the team wants to jump in</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 engine-section">
        <div className="container px-5 my-5">
          <div className="row gx-5">
            <div className="col-12 col-lg-6 mb-4 mb-lg-0">
              <div className="engine-side-card revealable" data-animate="fade-up">
                <h3>Safety & Reliability</h3>
                <ul>
                  <li>Health checks before any post is approved</li>
                  <li>Daily and hourly pacing limits tuned to your playbook</li>
                  <li>Instant failsafe if access changes or the UI shifts</li>
                </ul>
                <p className="mb-0">
                  The engine protects the brand: no double-posts, no spam, and no surprise tone shifts. It acts like a disciplined team member, not a bot.
                </p>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="engine-side-card revealable" data-animate="fade-up" style={{ transitionDelay: '140ms' }}>
                <h3>Lean Observability</h3>
                <ul>
                  <li>Structured logs that focus on wins and warnings</li>
                  <li>Configuration-based tuning with no redeploy hassle</li>
                  <li>Snapshots saved for stakeholder reviews and reporting</li>
                </ul>
                <p className="mb-0">
                  Ops teams get clarity instead of noise. You see the high-signal moments—what fired, what skipped, and what to double down on next.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 engine-section">
        <div className="container px-5 my-5">
          <div className="text-center mb-5 revealable" data-animate="fade-up">
            <h2 className="fw-bolder">Stack built for uptime</h2>
            <p className="lead">Every layer is chosen so the engine runs for months with minimal babysitting.</p>
          </div>
          <div className="engine-stack revealable" data-animate="fade-up">
            <span>Real-time conversation listeners</span>
            <span>AI reply layer with brand presets</span>
            <span>Orchestration and pacing controls</span>
            <span>Config-driven targeting system</span>
            <span>Alerting & recovery hooks</span>
            <span>Deployment-ready worker fleet</span>
          </div>
        </div>
      </section>

      <section className="py-5 engine-cta-section">
        <div className="container px-5 my-5">
          <div className="engine-cta-card revealable" data-animate="fade-up">
            <h2>Ready to activate the engine?</h2>
            <p className="mb-4">
              I package the automation, guardrails, and playbooks so your account stays active even when the team is heads-down. Reach out to unlock the Live Twitter Engagement Engine for your brand.
            </p>
            <a className="btn btn-web3-primary btn-lg px-4" href="https://t.me/DropXpert5" target="_blank" rel="noreferrer">
              <i className="bi bi-telegram me-2" />
              Message DropXpert on Telegram
            </a>
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
};

export default LiveEngine;

