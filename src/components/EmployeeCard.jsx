import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export default function EmployeeCard({ employee, showMoreInfo = true, companyName = 'google', index }) {
  const { toggleFavorite, isFavorite } = useContext(AppContext);

  if (!employee) return null;

  const { name, dob, location, picture, email } = employee;
  const fullName = `${name.first} ${name.last}`;
  const age = dob.age;
  const country = location.country;
  const city = location.city;
  const imageUrl = picture?.large || picture?.medium || 'https://via.placeholder.com/150';

  const fav = isFavorite(email);

  return (
    <div className="employee-card card shadow-sm h-100 border-0 overflow-hidden">
      <div className="card-image-wrapper position-relative">
        <img 
          src={imageUrl} 
          alt={fullName} 
          className="card-img-top employee-avatar img-fluid"
        />
        <button 
          className={`favorite-btn btn position-absolute top-0 end-0 m-3 ${fav ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(employee);
          }}
          title={fav ? "Remove from Favorites" : "Add to Favorites"}
          aria-label="Toggle Favorite"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill={fav ? "#ffca28" : "none"} 
            stroke={fav ? "#ffca28" : "white"} 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        </button>
      </div>

      <div className="card-body d-flex flex-column justify-content-between p-4">
        <div>
          <h5 className="employee-name card-title mb-1 text-truncate">{fullName}</h5>
          <p className="employee-meta text-muted mb-3">
            <span className="meta-badge age-badge me-2">{age} years old</span>
            <span className="meta-badge location-badge">{city}, {country}</span>
          </p>
        </div>

        {showMoreInfo && (
          <div className="mt-3">
            <Link 
              to={`/employee/?company=${encodeURIComponent(companyName)}&index=${index}`} 
              className="btn btn-primary w-100 more-info-btn py-2"
            >
              <span>More Info</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="ms-2 arrow-icon"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
