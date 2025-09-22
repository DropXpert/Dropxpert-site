import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark py-4 mt-auto">
      <div className="container px-5">
        <div className="row align-items-center justify-content-between flex-column flex-sm-row">
          <div className="col-auto"><div className="small m-0 text-white">Copyright &copy; DropXpert X Tool 2025</div></div>
          <div className="col-auto">
            <Link className="link-light small" to="/privacy">Privacy</Link>
            <span className="text-white mx-1">&middot;</span>
            <Link className="link-light small" to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
