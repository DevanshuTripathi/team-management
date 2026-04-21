import React from 'react';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="page">
      <div className="home-hero">
        <h2>👋 Welcome to Team Dashboard</h2>
        <p>Manage your student team members easily. Add, view, and explore team profiles.</p>
        <div>
          <Link to="/add"     className="btn btn-primary">➕ Add Member</Link>
          <Link to="/members" className="btn btn-success">👥 View Members</Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;