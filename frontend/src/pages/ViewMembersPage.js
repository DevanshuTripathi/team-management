import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ViewMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/members')
      .then(res => { setMembers(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="page"><p>Loading...</p></div>;

  return (
    <div className="page">
      <h2>👥 Team Members</h2>
      <Link to="/add" className="btn btn-primary" style={{marginBottom:'20px'}}>➕ Add Member</Link>
      {members.length === 0
        ? <p>No members found. Add one!</p>
        : <div className="cards-grid">
            {members.map(m => (
              <div className="card" key={m._id}>
                <img
                  src={m.image ? `http://localhost:5000/uploads/${m.image}` : 'https://via.placeholder.com/90'}
                  alt={m.name}
                />
                <h3>{m.name}</h3>
                <p>{m.role}</p>
                <Link to={`/members/${m._id}`} className="btn btn-success">View Details</Link>
              </div>
            ))}
          </div>
      }
    </div>
  );
}

export default ViewMembersPage;