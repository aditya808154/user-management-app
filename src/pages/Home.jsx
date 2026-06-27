import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home({ users, setUsers }) { // setUsers prop add kiya delete sync ke liye
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('name');

  const totalSlots = 50;
  const utilizationRate = users.length ? ((users.length / totalSlots) * 100).toFixed(1) : 0;

  // Local Delete Handler for Home Page
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { method: 'DELETE' })
        .then(() => {
          setUsers(users.filter(u => u.id !== id));
          alert('User removed from system registry.');
        });
    }
  };

  // Live Filtering Logic for Home Dashboard
  const filteredUsers = users.filter(user => {
    if (!searchQuery.trim()) return true;
    if (searchType === 'id') {
      return user.id && user.id.toString() === searchQuery.trim();
    }
    return user.name && user.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="container">
      {/* 1. Hero Banner */}
      <div className="dashboard-hero" style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        color: 'white',
        padding: '2.5rem',
        borderRadius: '12px',
        marginBottom: '2rem',
        boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ margin: 0, fontSize: '2.2rem', fontWeight: '800' }}>Control Center Dashboard</h1>
        <p style={{ color: '#94a3b8', marginTop: '0.5rem', fontSize: '1.1rem' }}>
          Real-time enterprise operations panel managing global core user indices.
        </p>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
          <Link to="/users" className="btn-primary" style={{ textDecoration: 'none', padding: '0.75rem 1.5rem' }}>
            Open Registry Table ↗
          </Link>
          <Link to="/add-user" className="btn-sm btn-view" style={{ background: '#334155', color: '#f8fafc', padding: '0.75rem 1.5rem', textDecoration: 'none', borderRadius: '6px' }}>
            + Provision New Node
          </Link>
        </div>
      </div>

      {/* 2. Analytics Grid */}
      <div className="stats-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div className="stat-card" style={{ padding: '1.75rem', borderLeft: '4px solid #2563eb', background: 'white', borderRadius: '8px' }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Active Records</span>
          <p style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0.5rem 0' }}>{users.length}</p>
          <span style={{ color: '#16a34a', fontSize: '0.85rem', fontWeight: '500' }}>↑ Live Database Stream</span>
        </div>

        <div className="stat-card" style={{ padding: '1.75rem', borderLeft: '4px solid #16a34a', background: 'white', borderRadius: '8px' }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>System Status</span>
          <p style={{ fontSize: '1.75rem', fontWeight: '800', margin: '0.9rem 0', color: '#16a34a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ animation: 'pulse 2s infinite', color: '#16a34a' }}>●</span> Operational
          </p>
          <span style={{ color: '#64748b', fontSize: '0.85rem' }}>Latency: 14ms (Optimal)</span>
        </div>

        <div className="stat-card" style={{ padding: '1.75rem', borderLeft: '4px solid #eab308', background: 'white', borderRadius: '8px' }}>
          <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600', textTransform: 'uppercase' }}>Server Capacity</span>
          <p style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0.5rem 0' }}>{utilizationRate}%</p>
          <div style={{ width: '100%', background: '#e2e8f0', height: '6px', borderRadius: '3px', marginTop: '0.5rem', overflow: 'hidden' }}>
            <div style={{ width: `${utilizationRate}%`, background: '#eab308', height: '100%' }}></div>
          </div>
        </div>
      </div>

      {/* 3. NEW: Dashboard Search Engine Wrapper */}
      <div className="search-container" style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        background: 'white',
        padding: '1.25rem',
        borderRadius: '8px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}>
        <input 
          type="text" 
          className="search-input"
          placeholder={searchType === 'name' ? "Quick search active node by name..." : "Enter exact node ID..."}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ flex: 1, padding: '0.75rem', border: '1px solid #cbd5e1', borderRadius: '6px' }}
        />
        <select 
          value={searchType} 
          onChange={(e) => { setSearchType(e.target.value); setSearchQuery(''); }}
          style={{ padding: '0.75rem', border: '1px solid #cbd5e1', borderRadius: '6px', background: '#f8fafc', fontWeight: '600' }}
        >
          <option value="name">Filter by Name</option>
          <option value="id">Filter by ID</option>
        </select>
      </div>

      {/* 4. Bottom Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }} className="form-grid">
        
        {/* Left Column: Filtered User Feed (READ, UPDATE, DELETE available here) */}
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h3 style={{ margin: '0 0 1rem 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
            {searchQuery ? 'Search Query Results' : 'Recent Registered Profiles'}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {/* Pehle 4 users dikhayega agar search khali hai, nahi toh pure filtered results */}
            {(searchQuery ? filteredUsers : filteredUsers.slice(0, 4)).map((user) => (
              <div key={user.id} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: '0.75rem 1rem', 
                background: '#f8fafc', 
                borderRadius: '6px', 
                border: '1px solid #e2e8f0' 
              }}>
                <div>
                  <strong style={{ display: 'block', color: '#1e293b' }}>{user.name} <span style={{fontSize: '0.8rem', color: '#94a3b8'}}>#{user.id}</span></strong>
                  <span style={{ fontSize: '0.85rem', color: '#64748b' }}>{user.email}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Link to={`/user/${user.id}`} className="btn-sm btn-view" style={{ textDecoration: 'none' }}>View</Link>
                  <Link to={`/edit-user/${user.id}`} className="btn-sm btn-edit" style={{ textDecoration: 'none', background: '#dbeafe', color: '#1e40af', padding: '0.375rem 0.75rem', borderRadius: '4px', fontSize: '0.85rem' }}>Edit</Link>
                  <button onClick={() => handleDelete(user.id)} className="btn-sm btn-delete" style={{ background: '#fee2e2', color: '#991b1b', border: 'none', padding: '0.375rem 0.75rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' }}>Delete</button>
                </div>
              </div>
            ))}
            {filteredUsers.length === 0 && (
              <p style={{ color: '#64748b', textAlign: 'center', padding: '1rem' }}>No telemetry profiles matched query.</p>
            )}
          </div>
        </div>

        {/* Right Column: Telemetry System Audit Logs */}
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h3 style={{ margin: '0 0 1rem 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>Telemetry Audit Logs</h3>
          <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.9rem', color: '#334155', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li><span style={{ color: '#16a34a', fontWeight: 'bold' }}>[SUCCESS]</span> API connection verified.</li>
            <li><span style={{ color: '#2563eb', fontWeight: 'bold' }}>[INFO]</span> Loaded {users.length} unique nodes to internal state.</li>
            <li><span style={{ color: '#16a34a', fontWeight: 'bold' }}>[ONLINE]</span> Dashboard index engine active.</li>
          </ul>
        </div>

      </div>
    </div>
  );
}