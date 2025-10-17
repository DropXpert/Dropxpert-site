import React from 'react';
import { usePageMeta } from './seo';

const SMMServices = () => {
  usePageMeta({
    title: 'SMM Services for Twitter | DropXpert',
    description:
      'Followers, likes, comments, views, retweets, and bookmarks - fast delivery, stable quality, dashboard updates on request.',
    canonical: '/smm',
    structuredData: {},
  });
  return (
    <>
      <section className="web3-header py-5 position-relative" id="smm-hero">
        <div className="container px-5 position-relative">
          <div className="row gx-5 align-items-center justify-content-center">
            <div className="col-12 col-lg-10 text-center">
              <div className="my-5">
                <span className="project-badge">Twitter / X Growth</span>
                <h1 className="display-5 fw-bolder mb-3">SMM Services for Twitter</h1>
                <p className="lead fw-normal mb-4">
                  Followers, likes, comments, views, retweets, and bookmarks - fast delivery, stable quality, dashboard updates on request.
                </p>
                <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                  {/* IMPORTANT: do not hardcode the real Telegram handle */}
                  <a className="btn btn-web3-primary btn-lg px-4" href="https://t.me/faiziweb3" target="_blank" rel="noreferrer">
                    <i className="bi bi-telegram me-2" />
                    Contact on Telegram
                  </a>
                  <a className="btn btn-web3-secondary btn-lg px-4" href="#smm-pricing">
                    View Pricing
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5" id="smm-services">
        <div className="container px-5 my-5">
          <div className="text-center mb-5">
            <h2 className="fw-bolder">What We Offer</h2>
            <p className="lead">Flexible packages across all core X/Twitter metrics.</p>
          </div>

          <div className="services-grid">
            <div className="services-grid-item">
              <div className="service-card h-100 p-4 rounded-3">
                <div className="display-6 mb-3"><i className="bi bi-person-plus" /></div>
                <h3 className="h5">Followers</h3>
                <p className="mb-0">Real-looking profiles, drip delivery, refill support on eligible tiers.</p>
              </div>
            </div>
            <div className="services-grid-item">
              <div className="service-card h-100 p-4 rounded-3">
                <div className="display-6 mb-3"><i className="bi bi-heart-fill" /></div>
                <h3 className="h5">Likes</h3>
                <p className="mb-0">Boost social proof on key posts with safe pacing.</p>
              </div>
            </div>
            <div className="services-grid-item">
              <div className="service-card h-100 p-4 rounded-3">
                <div className="display-6 mb-3"><i className="bi bi-chat-dots-fill" /></div>
                <h3 className="h5">Comments</h3>
                <p className="mb-0">Relevant comment boosts. Custom content available on request.</p>
              </div>
            </div>
            <div className="services-grid-item">
              <div className="service-card h-100 p-4 rounded-3">
                <div className="display-6 mb-3"><i className="bi bi-eye-fill" /></div>
                <h3 className="h5">Views</h3>
                <p className="mb-0">Traffic for posts to aid initial momentum and reach.</p>
              </div>
            </div>
            <div className="services-grid-item">
              <div className="service-card h-100 p-4 rounded-3">
                <div className="display-6 mb-3"><i className="bi bi-arrow-repeat" /></div>
                <h3 className="h5">Retweets</h3>
                <p className="mb-0">Amplify distribution while maintaining natural cadence.</p>
              </div>
            </div>
            <div className="services-grid-item">
              <div className="service-card h-100 p-4 rounded-3">
                <div className="display-6 mb-3"><i className="bi bi-bookmark-fill" /></div>
                <h3 className="h5">Bookmarks</h3>
                <p className="mb-0">Strengthen engagement signals for algorithmic lift.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5" id="smm-pricing">
        <div className="container px-5 my-5">
          <div className="text-center mb-5">
            <h2 className="fw-bolder">Pricing</h2>
            <p className="lead">Packages are customizable. For exact rates, message on Telegram.</p>
          </div>

          <div className="services-grid">
            <div className="services-grid-item">
              <div className="service-card h-100 p-4 rounded-3">
                <h3 className="h5 mb-3">Followers</h3>
                <ul className="mb-3 small">
                  <li>100 | 500 | 1k | 5k | 10k+</li>
                  <li>Drip delivery options</li>
                  <li>Refill on selected tiers</li>
                </ul>
                <a className="btn btn-web3-primary" href="https://t.me/faiziweb3" target="_blank" rel="noreferrer">
                  Get via Telegram
                </a>
              </div>
            </div>

            <div className="services-grid-item">
              <div className="service-card h-100 p-4 rounded-3">
                <h3 className="h5 mb-3">Engagement</h3>
                <ul className="mb-3 small">
                  <li>Likes / Comments / Retweets</li>
                  <li>Custom mixes per post</li>
                  <li>Safe pacing</li>
                </ul>
                <a className="btn btn-web3-primary" href="https://t.me/faiziweb3" target="_blank" rel="noreferrer">
                  Get via Telegram
                </a>
              </div>
            </div>

            <div className="services-grid-item">
              <div className="service-card h-100 p-4 rounded-3">
                <h3 className="h5 mb-3">Views & Bookmarks</h3>
                <ul className="mb-3 small">
                  <li>Views for posts</li>
                  <li>Bookmarks for signal</li>
                  <li>Bundles available</li>
                </ul>
                <a className="btn btn-web3-primary" href="https://t.me/faiziweb3" target="_blank" rel="noreferrer">
                  Get via Telegram
                </a>
              </div>
            </div>
          </div>

          <p className="small text-center mt-4" style={{ color: 'var(--text-dark)' }}>
          <code>Faiziweb3</code>
          </p>
        </div>
      </section>
    </>
  );
};

export default SMMServices;
