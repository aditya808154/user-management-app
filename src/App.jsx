import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import UserList from './pages/UserList';
import UserForm from './pages/UserForm';
import UserDetail from './pages/UserDetail';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initial Fetching from API
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching data: ", err);
        setLoading(false);
      });
  }, []);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home users={users} />} />
        <Route path="/users" element={<UserList users={users} setUsers={setUsers} loading={loading} />} />
        <Route path="/add-user" element={<UserForm users={users} setUsers={setUsers} />} />
        <Route path="/edit-user/:id" element={<UserForm users={users} setUsers={setUsers} />} />
        <Route path="/user/:id" element={<UserDetail users={users} />} />
      </Routes>
    </Router>
  );
}