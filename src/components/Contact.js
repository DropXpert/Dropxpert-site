import React from 'react';

const Contact = () => {
  return (
    <section className="py-5 contact-section" id="contact">
      <div className="container px-5">
        <div className="bg-light rounded-3 py-5 px-4 px-md-5 mb-5 revealable" data-animate="fade-up">
          <div className="text-center mb-5">
            <div className="feature"><i className="bi bi-envelope"></i></div>
            <h2 className="fw-bolder">Get in touch</h2>
            <p className="lead fw-normal text-muted mb-0">We'd love to hear from you</p>
          </div>
          <div className="row gx-5 justify-content-center">
            <div className="col-lg-8 col-xl-6 text-center">
              <p className="lead">
                Have questions, feedback, or need support? Reach out via:
                <a href="mailto:dropxpert5@gmail.com" className="d-block mt-3 contact-email">dropxpert5@gmail.com</a>
                <a href="https://t.me/DropXpert5" target="_blank" rel="noreferrer" className="d-block mt-2 contact-email">Telegram Channel</a>
                <a href="https://t.me/faiziweb3" target="_blank" rel="noreferrer" className="d-block mt-1 contact-email">Telegram (Faizi)</a>
                <a href="https://x.com/dropxpert5" target="_blank" rel="noreferrer" className="d-block mt-1 contact-email">X / Twitter</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
