import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function Header() {
  const location = useLocation();
  const { favorites } = useContext(AppContext);

  return (
    <header className="main-header navbar navbar-expand navbar-light sticky-top shadow-sm">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          <div className="logo-icon bg-primary text-white d-flex align-items-center justify-content-center rounded-3">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <span className="fw-bold font-outfit text-dark fs-4">PeopleFlow</span>
        </Link>

        <nav className="ms-auto">
          <ul className="navbar-nav align-items-center gap-3">
            <li className="nav-item">
              <Link 
                to="/" 
                className={`nav-link fw-semibold px-3 py-2 rounded-3 transition-all ${
                  location.pathname === '/' ? 'active-link text-primary bg-light' : 'text-secondary hover-link'
                }`}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/favs" 
                className={`nav-link fw-semibold px-3 py-2 rounded-3 transition-all d-flex align-items-center gap-2 ${
                  location.pathname === '/favs' ? 'active-link text-primary bg-light' : 'text-secondary hover-link'
                }`}
              >
                <span>Favorites</span>
                {favorites.length > 0 && (
                  <span className="badge bg-warning text-dark font-outfit px-2 py-1 rounded-circle fs-8 shadow-sm">
                    {favorites.length}
                  </span>
                )}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}