import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark py-4 mt-auto">
      <div className="container px-5">
        <div className="row align-items-center justify-content-between flex-column flex-sm-row">
          <div className="col-auto">
            <div className="small m-0 text-white">Copyright &copy; FaiziDX 2025</div>
          </div>
          <div className="col-auto d-flex align-items-center gap-3">
            <a className="link-light small" href="https://x.com/dropxpert5" target="_blank" rel="noreferrer" title="X / Twitter">
              <i className="bi bi-twitter-x" />
            </a>
            <a className="link-light small" href="https://github.com/DropXpert" target="_blank" rel="noreferrer" title="GitHub">
              <i className="bi bi-github" />
            </a>
            <a className="link-light small" href="https://t.me/DropXpert5" target="_blank" rel="noreferrer" title="Telegram Channel">
              <i className="bi bi-telegram" />
            </a>
            <a className="link-light small" href="https://t.me/faiziweb3" target="_blank" rel="noreferrer" title="Telegram (Faizi)">
              <i className="bi bi-telegram" />
            </a>
            <span className="text-white mx-1">&middot;</span>
            <Link className="link-light small" to="/privacy">Privacy</Link>
            <span className="text-white mx-1">&middot;</span>
            <Link className="link-light small" to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
