import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function UserList({ users, setUsers, loading }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('name'); // 'name' ya 'id'

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user permanently?')) {
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { method: 'DELETE' })
        .then(() => {
          setUsers(users.filter(u => u.id !== id));
          alert('User removed successfully.');
        });
    }
  };

  // 🔥 UPDATED & ROBUST FILTER LOGIC 🔥
  const filteredUsers = users.filter(user => {
    // Agar search box khali hai, toh saare users dikhao
    if (!searchQuery.trim()) return true;

    if (searchType === 'id') {
      // String aur Number dono ko handle karne ke liye loose equality (==) ya toString() safe check
      return user.id && user.id.toString() === searchQuery.trim();
    } else {
      // Name search safely handling lower case and undefined values
      return user.name && user.name.toLowerCase().includes(searchQuery.toLowerCase());
    }
  });

  if (loading) return <div className="container"><div className="spinner"></div></div>;

  return (
    <div className="container">
      <h1>Database Registry</h1>
      
      {/* Search Bar Controls */}
      <div className="search-container">
        <input 
          type="text" 
          className="search-input"
          placeholder={searchType === 'name' ? "Search users by full name..." : "Enter exact User ID (e.g. 1)..."}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select 
          className="search-input" 
          style={{maxWidth: '150px'}} 
          value={searchType} 
          onChange={(e) => { setSearchType(e.target.value); setSearchQuery(''); }} // Switch karte hi query clear
        >
          <option value="name">By Name</option>
          <option value="id">By ID</option>
        </select>
      </div>

      {/* Table Grid */}
      <div className="table-responsive">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Company</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map(user => (
                <tr key={user.id}>
                  <td><strong>#{user.id}</strong></td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.company?.name || 'N/A'}</td>
                  <td className="actions">
                    <Link to={`/user/${user.id}`} className="btn-sm btn-view">View</Link>
                    <Link to={`/edit-user/${user.id}`} className="btn-sm btn-edit">Edit</Link>
                    <button onClick={() => handleDelete(user.id)} className="btn-sm btn-delete">Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{textAlign: 'center', padding: '2rem', color: '#64748b'}}>
                  No user profiles matched your search parameters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}