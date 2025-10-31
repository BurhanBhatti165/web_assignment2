import React, { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    
    document.title = "ASSIGNMENT 2";
  }, []);

  return (
    <div className="app-root">
      <header className="site-header">
        <div className="container header-inner">

          <div className="brand-row">
            <div className="brand">ASSIGNMENT 2</div>
            <div className="brand-tag">React Hooks Exercises</div>
          </div>

          <div className="header-actions">
            <button className="hamburger" onClick={() => setMobileOpen((s) => !s)} aria-label="Menu">
              <span className="bar" />
              <span className="bar" />
              <span className="bar" />
            </button>
          </div>
        </div>
      </header>

  
      <div className="nav-bar">
        <nav className={`site-nav ${mobileOpen ? "open" : ""}`} aria-label="Main">
          <NavLink to="/" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")} end>
            Home
          </NavLink>
          <NavLink to="/movies" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Movies</NavLink>
          <NavLink to="/counter" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Counter</NavLink>
          <NavLink to="/profile" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Profile</NavLink>
          <NavLink to="/feedback" className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}>Feedback</NavLink>
        </nav>
      </div>

      <main className="container main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} ASSIGNMENT 2</div>
      </footer>
    </div>
  );
}
