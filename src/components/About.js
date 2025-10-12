import React from 'react';

const About = () => {
  return (
    <section className="py-5" id="about">
      <div className="container px-5 my-5">
        <div className="row gx-5 align-items-center">
          <div className="col-lg-7 mb-4 mb-lg-0">
<h2 className="fw-bolder mb-3">About Me</h2>
<p className="lead">I'm Faizi, owner of <strong>DropXpert</strong> and a <strong>Frontend Developer</strong> with <strong>2+ years of experience</strong>. I specialize in building modern, responsive web applications and have been deeply involved in Web3, creating AI and automation tools for multiple projects.</p>
            <p className="mb-3">Beyond frontend development, I manage communities, support project development, and help teams with professional social media growth. I focus on clean code, intuitive UX, and measurable outcomes.</p>
            <ul className="list-unstyled mb-4">
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>Frontend development (React, JavaScript, CSS)</li>
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>AI & automation for Web3 workflows</li>
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>Community management & engagement</li>
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>Project development & UI/UX design</li>
              <li className="mb-2"><i className="bi bi-check2-circle me-2"></i>Social media strategy & management</li>
            </ul>

            <div className="row g-3">
              <div className="col-6 col-md-3">
                <div className="stats p-3 text-center rounded-3">
                  <div className="h4 m-0">2+</div>
                  <div className="small text-muted">Years Dev</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stats p-3 text-center rounded-3">
                  <div className="h4 m-0">Web3+</div>
                  <div className="small text-muted">Years active</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stats p-3 text-center rounded-3">
                  <div className="h4 m-0">Tools</div>
                  <div className="small text-muted">AI & automation</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stats p-3 text-center rounded-3">
                  <div className="h4 m-0">Communities</div>
                  <div className="small text-muted">Managed & grown</div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="bg-light rounded-3 p-4">
              <div className="d-flex align-items-start">
                <div className="me-3 display-6"><i className="bi bi-person-badge"></i></div>
                <div>
                  <h3 className="h5 mb-2">What I value</h3>
                  <p className="mb-2">Professional execution, clean code, and intuitive user experiences. I focus on modern design patterns, performance optimization, and delivering measurable results.</p>
                  <a className="contact-email" href="mailto:dropxpert5@gmail.com">dropxpert5@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
