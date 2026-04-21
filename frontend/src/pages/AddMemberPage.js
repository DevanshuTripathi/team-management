import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AddMemberPage() {
  const [form, setForm]   = useState({ name:'', role:'', email:'', phone:'', bio:'' });
  const [image, setImage] = useState(null);
  const [msg, setMsg]     = useState('');
  const navigate          = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.role || !form.email) {
      setMsg('❌ Name, Role, and Email are required.'); return;
    }
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (image) data.append('image', image);

    try {
      await axios.post('http://localhost:5000/api/members', data);
      setMsg('✅ Member added successfully!');
      setTimeout(() => navigate('/members'), 1500);
    } catch (err) {
      setMsg('❌ Error adding member.');
    }
  };

  return (
    <div className="page">
      <h2>➕ Add New Member</h2>
      <div className="form-box">
        {msg && <p style={{marginBottom:'16px', color: msg.startsWith('✅') ? 'green' : 'red'}}>{msg}</p>}
        <form onSubmit={handleSubmit}>
          {['name','role','email','phone'].map(field => (
            <div className="form-group" key={field}>
              <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <input name={field} value={form[field]} onChange={handleChange}
                placeholder={`Enter ${field}`} />
            </div>
          ))}
          <div className="form-group">
            <label>Bio</label>
            <textarea name="bio" value={form.bio} onChange={handleChange}
              rows="3" placeholder="Short bio..." />
          </div>
          <div className="form-group">
            <label>Profile Photo</label>
            <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
          </div>
          <button type="submit" className="btn btn-primary">Submit</button>
          <button type="button" className="btn btn-secondary"
            onClick={() => navigate('/')}>Cancel</button>
        </form>
      </div>
    </div>
  );
}

export default AddMemberPage;