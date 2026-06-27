import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function UserForm({ users, setUsers }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  // Storing entire comprehensive fields schema
  const [formData, setFormData] = useState({
    name: '', username: '', email: '', phone: '', website: '',
    companyName: '', city: ''
  });

  useEffect(() => {
    if (isEditMode) {
      const existingUser = users.find(u => u.id.toString() === id);
      if (existingUser) {
        setFormData({
          name: existingUser.name || '',
          username: existingUser.username || '',
          email: existingUser.email || '',
          phone: existingUser.phone || '',
          website: existingUser.website || '',
          companyName: existingUser.company?.name || '',
          city: existingUser.address?.city || ''
        });
      }
    }
  }, [id, isEditMode, users]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mapping flat UI fields into complex JSON structure
    const structuredUserData = {
      name: formData.name,
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      company: { name: formData.companyName },
      address: { city: formData.city }
    };

    if (isEditMode) {
      const updatedList = users.map(u => 
        u.id.toString() === id ? { ...u, ...structuredUserData } : u
      );
      setUsers(updatedList);
      
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        method: 'PUT',
        body: JSON.stringify(structuredUserData),
        headers: { 'Content-type': 'application/json' }
      }).then(() => {
        alert('User profile synchronization complete (Updated locally).');
        navigate('/users');
      });

    } else {
      const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
      const finalNewUser = { id: newId, ...structuredUserData };

      setUsers([finalNewUser, ...users]);

      fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        body: JSON.stringify(finalNewUser),
        headers: { 'Content-type': 'application/json' }
      }).then(() => {
        alert('New security record initialized successfully.');
        navigate('/users');
      });
    }
  };

  return (
    /* Outer container configured with strict center layout matrix */
    <div className="container" style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '85vh', /* Takes height dynamically relative to browser screen */
      padding: '1rem'
    }}>
      <div className="form-container" style={{
        maxWidth: '750px', 
        width: '100%', /* Mobile friendly fluid resizing */
        background: 'white', 
        padding: '2rem', 
        borderRadius: '0.5rem',
        boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', /* Clean modern shadow layer */
        margin: '0' /* Removing legacy margins */
      }}>
        <h2 style={{ margin: '0 0 1rem 0', borderBottom: '2px solid #f1f5f9', paddingBottom: '0.75rem' }}>
          {isEditMode ? `Edit Profile Management (#ID: ${id})` : 'Register Profile Dossier'}
        </h2>
        
        <form onSubmit={handleSubmit} className="form-grid" style={{ marginTop: '1.5rem' }}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
          </div>
          
          <div className="form-group">
            <label>Username</label>
            <input type="text" name="username" className="form-control" value={formData.username} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Email ID</label>
            <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Website URL</label>
            <input type="text" name="website" className="form-control" value={formData.website} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Company Name</label>
            <input type="text" name="companyName" className="form-control" value={formData.companyName} onChange={handleChange} />
          </div>

          <div className="form-group" style={{ gridColumn: 'span 2' }}>
            <label>City (Address)</label>
            <input type="text" name="city" className="form-control" value={formData.city} onChange={handleChange} />
          </div>

          <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="btn-primary" style={{ border: 'none', padding: '0.75rem 1.5rem', cursor: 'pointer', borderRadius: '4px' }}>
              Save Profile Configuration
            </button>
            <button type="button" onClick={() => navigate('/users')} className="btn-sm btn-view" style={{ padding: '0.75rem 1.5rem', borderRadius: '4px' }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}