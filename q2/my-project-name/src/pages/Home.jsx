import React from "react";

export default function Home() {
  return (
    <div className="home-hero">
      <h2>ASSIGNMENT 2</h2>
      <p className="lead">React hooks, forms and routing exercises implemented as pages.</p>
      <div className="home-grid">
        <div className="card">
          <h3>Movie List</h3>
          <p>Manage movies, edit titles inline and remove items.</p>
        </div>
        <div className="card">
          <h3>Counter</h3>
          <p>Simple counter with configurable step and guards.</p>
        </div>
        <div className="card">
          <h3>Profile</h3>
          <p>Toggle details and switch theme modes.</p>
        </div>
        <div className="card">
          <h3>Feedback</h3>
          <p>Submit feedback via a controlled form.</p>
        </div>
      </div>
    </div>
  );
}
