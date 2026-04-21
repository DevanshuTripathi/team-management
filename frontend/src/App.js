import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage         from './pages/HomePage';
import AddMemberPage    from './pages/AddMemberPage';
import ViewMembersPage  from './pages/ViewMembersPage';
import MemberDetailPage from './pages/MemberDetailPage';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <h1>🎓 Student Team Manager</h1>
        </header>
        <main>
          <Routes>
            <Route path="/"           element={<HomePage />} />
            <Route path="/add"        element={<AddMemberPage />} />
            <Route path="/members"    element={<ViewMembersPage />} />
            <Route path="/members/:id" element={<MemberDetailPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;