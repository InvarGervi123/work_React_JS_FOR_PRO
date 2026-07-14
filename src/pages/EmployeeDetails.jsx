import React, { useEffect, useState, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AppContext } from '../context/AppContext';
import LeafletMap from '../components/LeafletMap';

export default function EmployeeDetails() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useContext(AppContext);

  const company = searchParams.get('company') || 'google';
  const indexVal = parseInt(searchParams.get('index') || '0', 10);

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const fetchData = async () => {
      try {
        // Try randomuser.me primary API
        const response = await axios.get(`https://randomuser.me/api/?results=10&seed=${encodeURIComponent(company)}`);
        if (active) {
          const results = response.data.results;
          if (results && results[indexVal]) {
            setEmployee(results[indexVal]);
          } else {
            throw new Error('Employee index out of range');
          }
        }
      } catch (err) {
        console.warn('Primary API failed, trying fallback:', err.message);
        try {
          // Fallback monkeys API
          const response = await axios.get('https://monkeys.co.il/api2/wo.php');
          if (active) {
            const results = response.data.results || response.data;
            // The fallback API might return results directly as array or under results key
            const list = Array.isArray(results) ? results : [];
            if (list[indexVal]) {
              setEmployee(list[indexVal]);
            } else {
              throw new Error('Employee not found in fallback API');
            }
          }
        } catch (fallbackErr) {
          if (active) {
            setError('Failed to fetch employee details from both primary and fallback servers.');
          }
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      active = false;
    };
  }, [company, indexVal]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Retrieving employee credentials...</p>
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger" role="alert">
          {error || 'Employee details could not be retrieved.'}
        </div>
        <button className="btn btn-primary mt-3" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  const { name, dob, location, picture, email, phone } = employee;
  const fullName = `${name.first} ${name.last}`;
  const streetAddress = `${location.street?.name || ''} ${location.street?.number || ''}`;
  const city = location.city;
  const country = location.country;
  const lat = location.coordinates?.latitude || '0';
  const lon = location.coordinates?.longitude || '0';
  const fav = isFavorite(email);

  return (
    <div className="employee-details-page py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="card shadow border border-1 overflow-hidden rounded-3 bg-white p-4">
              <h2 className="fw-bold text-center text-dark mb-4 font-outfit">
                Info about: {fullName}
              </h2>
              
              <div className="text-center mb-4">
                <img 
                  src={picture?.large} 
                  alt={fullName} 
                  className="rounded-3 shadow-sm border border-2 border-dark details-avatar-img"
                  style={{ width: '180px', height: '180px', objectFit: 'cover' }}
                />
              </div>

              <div className="text-center details-text-list mb-4 font-outfit">
                <p className="mb-2 fs-5"><strong className="text-muted">Age:</strong> {dob.age}</p>
                <p className="mb-2 fs-5"><strong className="text-muted">Country:</strong> {country}</p>
                <p className="mb-2 fs-5"><strong className="text-muted">City:</strong> {city}</p>
                <p className="mb-2 fs-5"><strong className="text-muted">Email:</strong> <span className="text-dark">{email}</span></p>
                <p className="mb-2 fs-5"><strong className="text-muted">phone:</strong> {phone}</p>
              </div>

              <div className="mb-4 d-flex justify-content-center">
                <div style={{ width: "100%", maxWidth: "500px" }}>
                  <LeafletMap lat={lat} lon={lon} label={fullName} />
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mt-5 px-3">
                <button 
                  className="btn text-white px-5 py-2.5 fw-bold rounded-2 details-back-btn" 
                  onClick={() => navigate(-1)}
                >
                  Back
                </button>

                <button 
                  className="btn p-0 border-0 bg-transparent details-fav-star-btn" 
                  onClick={() => toggleFavorite(employee)}
                  title={fav ? "Remove from Favorites" : "Add to Favorites"}
                >
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="60" 
                    height="60" 
                    viewBox="0 0 24 24" 
                    fill={fav ? "#ffca28" : "none"} 
                    stroke="black" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className="fav-star-icon"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
