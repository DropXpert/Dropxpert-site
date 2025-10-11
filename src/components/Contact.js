import React from 'react';

const Contact = () => {
  return (
    <section className="py-5 contact-section-web4" id="contact">
      <div className="container px-5">
        <div className="contact-web4-wrapper revealable" data-animate="fade-up">
          <div className="text-center mb-5">
            <div className="contact-icon-glow mb-4">
              <i className="bi bi-chat-dots-fill"></i>
            </div>
            <h2 className="contact-web4-title mb-3">Get in Touch</h2>
            <p className="contact-web4-subtitle">Let's connect and build something amazing together</p>
          </div>
          
          <div className="row g-4 justify-content-center mt-4">
            <div className="col-lg-10 col-xl-8">
              <div className="contact-grid">
                
                <a href="mailto:dropxpert5@gmail.com" className="contact-card">
                  <div className="contact-card-icon">
                    <i className="bi bi-envelope-fill"></i>
                  </div>
                  <div className="contact-card-content">
                    <h4>Email</h4>
                    <p>dropxpert5@gmail.com</p>
                  </div>
                  <div className="contact-card-arrow">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </a>

                <a href="https://t.me/DropXpert5" target="_blank" rel="noreferrer" className="contact-card">
                  <div className="contact-card-icon">
                    <i className="bi bi-telegram"></i>
                  </div>
                  <div className="contact-card-content">
                    <h4>Telegram Channel</h4>
                    <p>@DropXpert5</p>
                  </div>
                  <div className="contact-card-arrow">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </a>

                <a href="https://t.me/faiziweb3" target="_blank" rel="noreferrer" className="contact-card">
                  <div className="contact-card-icon">
                    <i className="bi bi-person-fill"></i>
                  </div>
                  <div className="contact-card-content">
                    <h4>Direct Chat</h4>
                    <p>@faiziweb3</p>
                  </div>
                  <div className="contact-card-arrow">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </a>

                <a href="https://x.com/dropxpert5" target="_blank" rel="noreferrer" className="contact-card">
                  <div className="contact-card-icon">
                    <i className="bi bi-twitter-x"></i>
                  </div>
                  <div className="contact-card-content">
                    <h4>X / Twitter</h4>
                    <p>@dropxpert5</p>
                  </div>
                  <div className="contact-card-arrow">
                    <i className="bi bi-arrow-right"></i>
                  </div>
                </a>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
