import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import EmployeeCard from '../components/EmployeeCard';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  // Local state for the text input
  const [inputValue, setInputValue] = useState(searchQuery);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Sync input value if search param changes (e.g. going back or typing in URL)
  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const targetCompany = searchQuery.trim() || 'google';

    const fetchEmployees = async () => {
      try {
        const response = await axios.get(`https://randomuser.me/api/?results=10&seed=${encodeURIComponent(targetCompany)}`);
        if (active) {
          const results = response.data.results;
          if (results && results.length > 0) {
            setEmployees(results);
          } else {
            throw new Error('No employees found.');
          }
        }
      } catch (err) {
        console.warn('Primary randomuser.me API failed, attempting monkeys.co.il fallback:', err.message);
        try {
          const response = await axios.get('https://monkeys.co.il/api2/wo.php');
          if (active) {
            const results = response.data.results || response.data;
            const list = Array.isArray(results) ? results : [];
            if (list.length > 0) {
              setEmployees(list);
            } else {
              throw new Error('No employees found in fallback API.');
            }
          }
        } catch (fallbackErr) {
          if (active) {
            setError('Could not establish a connection to the employee database. Please check your internet connection.');
          }
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchEmployees();

    return () => {
      active = false;
    };
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = inputValue.trim();
    if (query) {
      setSearchParams({ search: query });
    } else {
      setSearchParams({});
    }
  };

  const currentSeed = searchQuery.trim() || 'google';

  return (
    <div className="home-page pb-5">
      {/* Visual Yellow/Orange Corporate Strip */}
      {!searchQuery && (
        <div className="corporate-strip py-5 mb-5 text-center shadow-sm">
          <div className="container">
            <span className="badge bg-warning text-dark mb-2 px-3 py-2 fs-7 fw-bold uppercase-track">
              Internal Corporate Portal
            </span>
            <h1 className="display-5 fw-extrabold text-white text-shadow-sm mb-3">
              Search Employees, Manage Teams
            </h1>
            <p className="text-white-50 lead mx-auto max-w-2xl mb-0">
              Locate staff members, view addresses, trace office coordinates, and save profiles locally.
            </p>
          </div>
        </div>
      )}

      <div className={`container ${searchQuery ? 'pt-5' : ''}`}>
        {/* Search Bar Row */}
        <div className="row justify-content-center mb-5">
          <div className="col-12 col-md-8 col-lg-6">
            <form onSubmit={handleSearchSubmit} className="search-form d-flex gap-2 p-2 rounded-4 shadow-sm bg-white border">
              <div className="input-group align-items-center flex-grow-1 ps-2">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="#a0aec0" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="me-2"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input 
                  type="text" 
                  className="form-control border-0 shadow-none py-2 font-outfit"
                  placeholder="Enter company name (e.g., google, wizzer)..." 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary px-4 py-2 font-outfit fw-semibold rounded-3 search-submit-btn">
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Dynamic Title */}
        <div className="mb-4">
          <h2 className="fw-bold section-title font-outfit text-dark mb-1">
            {searchQuery.trim() 
              ? `Search for employees of ${searchQuery.toUpperCase()}`
              : 'Employees of the month:'}
          </h2>
          <p className="text-muted small">Showing staff registered under organizational seed: "{currentSeed}"</p>
        </div>

        {/* Results / Loader / Error */}
        {loading ? (
          <div className="py-5 text-center">
            <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Retrieving company staff list...</p>
          </div>
        ) : error ? (
          <div className="alert alert-danger rounded-3 py-4 shadow-sm" role="alert">
            <h4 className="alert-heading fw-bold">Database Error</h4>
            <p className="mb-0">{error}</p>
          </div>
        ) : (
          <div className="row g-4">
            {employees.map((emp, idx) => (
              <div key={emp.email || idx} className="col-12 col-md-6 col-lg-4 col-xl-3">
                <EmployeeCard 
                  employee={emp} 
                  showMoreInfo={true} 
                  companyName={currentSeed} 
                  index={idx} 
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
