import React from 'react';

const Header = () => {
  return (
    <header className="web3-header py-5">
      <div className="container px-5">
        <div className="row gx-5 align-items-center justify-content-center">
          <div className="col-12 text-center">
            <div className="my-5">
              <h1 className="display-5 fw-bolder mb-2">Automate Your Twitter Workflow with X Bot DropXpert</h1>
              <p className="lead fw-normal mb-4">Supercharge your Twitter presence with AI-powered engagement, targeted lead generation, and automated audience growth. Stop the manual grind and start building meaningful connections.</p>
              <div className="d-grid gap-3 d-sm-flex justify-content-sm-center">
                <a className="btn btn-web3-primary btn-lg px-4 me-sm-3" href="#features">Learn More</a>
                <a className="btn btn-web3-secondary btn-lg px-4" href="https://chrome.google.com/webstore">Install for Chrome</a>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </header>
  );
}

export default Header;
