import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';

function MemberDetailPage() {
  const { id }              = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/members/${id}`)
      .then(res => { setMember(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page"><p>Loading...</p></div>;
  if (!member)  return <div className="page"><p>Member not found.</p></div>;

  return (
    <div className="page">
      <h2>👤 Member Details</h2>
      <div className="detail-card">
        <img
          src={member.image ? `http://localhost:5000/uploads/${member.image}` : 'https://via.placeholder.com/150'}
          alt={member.name}
        />
        <div className="detail-info">
          <p><strong>Name:</strong>  {member.name}</p>
          <p><strong>Role:</strong>  {member.role}</p>
          <p><strong>Email:</strong> {member.email}</p>
          <p><strong>Phone:</strong> {member.phone || 'N/A'}</p>
          <p><strong>Bio:</strong>   {member.bio   || 'N/A'}</p>
        </div>
      </div>
      <br />
      <Link to="/members" className="btn btn-secondary">⬅ Back to Members</Link>
    </div>
  );
}

export default MemberDetailPage;