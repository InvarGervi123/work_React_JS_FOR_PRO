import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import EmployeeDetails from './pages/EmployeeDetails';
import Page404 from './pages/Page404';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Header />
        <main className="app-content-wrapper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favs" element={<Favorites />} />
            <Route path="/employee" element={<EmployeeDetails />} />
            <Route path="/*" element={<Page404 />} />
          </Routes>
        </main>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
