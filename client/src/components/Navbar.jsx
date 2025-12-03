// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext.jsx';

// export default function Navbar() {
//   const { token, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/');
//   };

//   const username = token ? JSON.parse(atob(token.split('.')[1])).username : null;
//   const initial = username ? username[0].toUpperCase() : '';

//   return (
//     <nav style={{
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       padding: '10px 30px',
//       backgroundColor: '#ffffff',
//       borderBottom: '1px solid #ccc',
//       marginBottom: '20px'
//     }}>
//       <h2 style={{ margin: 0 }}>🎬 Caroline's Movie Library</h2>

//       <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
//         <Link to="/">Movies</Link>
//         <Link to="/my">My Borrowed</Link>

//         {token ? (
//           <>
//             <div style={{
//               width: '32px',
//               height: '32px',
//               borderRadius: '50%',
//               backgroundColor: '#007bff',
//               color: '#fff',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               fontWeight: 'bold',
//               fontSize: '16px',
//               fontFamily: 'Arial'
//             }}>
//               {initial}
//             </div>
//             <button onClick={handleLogout} style={{
//               padding: '6px 12px',
//               backgroundColor: '#dc3545',
//               color: 'white',
//               border: 'none',
//               borderRadius: '6px'
//             }}>
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register">Register</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const username = token ? JSON.parse(atob(token.split('.')[1])).username : null;
  const initial = username ? username[0].toUpperCase() : '';

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 30px',
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #ccc',
      marginBottom: '20px'
    }}>
      <h2 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 'bold' }}>
        🎬 Caroline's Movie Library
      </h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#4B0082', fontWeight: 'bold' }}>Movies</Link>
        <Link to="/my" style={{ textDecoration: 'none', color: '#4B0082', fontWeight: 'bold' }}>My Borrowed</Link>

        {token ? (
          <>
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              backgroundColor: '#007bff',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '16px',
              fontFamily: 'Arial'
            }}>
              {initial}
            </div>
            <button onClick={handleLogout} style={{
              padding: '6px 12px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none', color: '#4B0082', fontWeight: 'bold' }}>Login</Link>
            <Link to="/register" style={{ textDecoration: 'none', color: '#4B0082', fontWeight: 'bold' }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
