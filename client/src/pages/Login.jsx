// import { useState } from 'react';
// import axios from '../api/axios.js';
// import { useAuth } from '../context/AuthContext.jsx';
// import { useNavigate } from 'react-router-dom';

// export default function Login() {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const { login } = useAuth();
//   const nav = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const res = await axios.post('/auth/login', { username, password });
//     login(res.data.token);
//     nav('/movies');
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Login</h2>
//       <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
//       <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" type="password" />
//       <button type="submit">Login</button>
//     </form>
//   );
// }
import { useState } from 'react';
import axios from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [greeting, setGreeting] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/login', { username, password });
      login(res.data.token);
      setGreeting(`Welcome, ${username}! Have a nice day 💖`);
      setTimeout(() => {
        navigate('/');
        window.location.reload(); 
      }, 1500); 
    } catch (err) {
      alert('Login failed: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  return (
    <div style={{ padding: '30px', textAlign: 'center' }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit} style={{ display: 'inline-block', marginTop: '20px' }}>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          style={{ display: 'block', margin: '10px auto', padding: '10px', width: '200px' }}
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          style={{ display: 'block', margin: '10px auto', padding: '10px', width: '200px' }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Login
        </button>
      </form>
      {greeting && (
        <p style={{
          marginTop: '20px',
          fontSize: '20px',
          fontWeight: '500',
          color: '#e91e63'
        }}>
          {greeting}
        </p>
      )}
    </div>
  );
}
