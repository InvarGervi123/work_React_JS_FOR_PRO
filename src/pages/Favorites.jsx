import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import EmployeeCard from '../components/EmployeeCard';

export default function Favorites() {
  const { favorites } = useContext(AppContext);

  return (
    <div className="favorites-page py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold page-title mb-2">Your favorite employees</h1>
          <p className="text-muted lead">Your curated list of selected team members and contractors.</p>
        </div>

        {favorites.length === 0 ? (
          <div className="empty-favorites-container text-center py-5 shadow-sm border border-dashed rounded-4 bg-light">
            <div className="mb-4">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="64" 
                height="64" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#6c757d" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <h3 className="fw-semibold text-dark mb-2">No Favorites Saved Yet</h3>
            <p className="text-muted mb-4 max-w-md mx-auto">
              Go back to the homepage, search for employees, and tap the star icon on any card to save them here for quick access.
            </p>
          </div>
        ) : (
          <div className="row g-4 justify-content-center">
            {favorites.map((emp, index) => (
              <div key={emp.email} className="col-12 col-md-6 col-lg-4 col-xl-3">
                <EmployeeCard 
                  employee={emp} 
                  showMoreInfo={false} 
                  index={index} 
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
