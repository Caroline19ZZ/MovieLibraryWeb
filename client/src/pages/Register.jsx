import { useState } from 'react';
import axios from '../api/axios.js';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('/auth/register', { username, password, phone });
    alert('Registered! Now login.');
    nav('/login');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone (10 digits)" />
      <button type="submit">Register</button>
    </form>
  );
}
