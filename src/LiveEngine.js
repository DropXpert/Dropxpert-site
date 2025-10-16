import React from 'react';
import Contact from './components/Contact';

const LiveEngine = () => {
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
                  Production-grade automation that keeps brands visible on X (Twitter) every hour of the day without sounding
                  robotic. Real-time monitoring, human-quality replies, and strict guardrails deliver respectful automation that converts timing into traction.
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
                Eleven Playwright-powered headless sessions keep priority profiles live. New tweets surface in seconds, complete with context and author metadata.
              </p>
              <ul>
                <li>Parallel sessions with auto-recovery</li>
                <li>Per-account JSON config for targeting</li>
                <li>Screenshot capture for audit trails</li>
              </ul>
            </div>

            <div className="engine-card revealable" data-animate="fade-up" style={{ transitionDelay: '140ms' }}>
              <div className="engine-icon">
                <i className="bi bi-diagram-3" />
              </div>
              <h3>Smart Triage Queue</h3>
              <p>
                Every find is scored, de-duplicated, and timestamped before it hits the main account. Operators see what matters first and can adjust priorities live.
              </p>
              <ul>
                <li>Priority scoring + dedupe pipeline</li>
                <li>Replay-safe queue with persistence</li>
                <li>Quotas and cooldowns baked in</li>
              </ul>
            </div>

            <div className="engine-card revealable" data-animate="fade-up" style={{ transitionDelay: '280ms' }}>
              <div className="engine-icon">
                <i className="bi bi-chat-dots" />
              </div>
              <h3>Human-Sounding Replies</h3>
              <p>
                A Groq LLM, tuned per account, drafts concise responses that respect voice guidelines. If the model is offline, curated fallback copy keeps the cadence.
              </p>
              <ul>
                <li>Prompt sets per persona + tone</li>
                <li>Probability gates for opt-out moments</li>
                <li>Manual override ready when needed</li>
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
                  <li>Session health checks before any action posts</li>
                  <li>Rate limits by day, hour, and per-account probability</li>
                  <li>Instant failsafe if authentication drops or UI shifts</li>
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
                  <li>Structured logs focused on wins and warnings</li>
                  <li>JSON config for rapid tuning without redeploys</li>
                  <li>Snapshots kept for stakeholder reviews</li>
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
            <span>Playwright Headless Sessions</span>
            <span>Groq LLM (prompt tuned per account)</span>
            <span>Node.js + Express Orchestration</span>
            <span>Persistent Queue + JSON Config</span>
            <span>Telegram & Email Alerts</span>
            <span>Dockerized Worker Fleet</span>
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
