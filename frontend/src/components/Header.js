import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="logo">
          <div className="logo-circle">
            <div className="logo-icon">
              <div className="logo-symbol">
                <i className="fas fa-graduation-cap"></i>
              </div>
            </div>
          </div>
          <div className="logo-content">
            <span className="logo-text">
              <span className="logo-main">CAREER POINT</span>
              <span className="logo-sub">UNIVERSITY</span>
            </span>
            <span className="blog-text">| BLOG</span>
          </div>
        </div>
        <ul className="nav-menu">
          <li><a href="/">Academic</a></li>
          <li><a href="#life">Life at CPU</a></li>
          <li><a href="#placement">Placement</a></li>
          <li><a href="#awards">Awards</a></li>
          <li className="dropdown">
            <a href="#clubs">Clubs <i className="fas fa-chevron-down"></i></a>
          </li>
          <li className="dropdown">
            <a href="#news">News <i className="fas fa-chevron-down"></i></a>
          </li>
          <li><a href="#success">Success Stories</a></li>
        </ul>
        <button className="search-btn" aria-label="Search">
          <i className="fas fa-search"></i>
        </button>
      </nav>
    </header>
  );
};

export default Header;
