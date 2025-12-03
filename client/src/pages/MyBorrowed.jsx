import { useEffect, useState } from 'react';
import axios from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function MyBorrowed() {
  const [movies, setMovies] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    const fetchBorrowedMovies = async () => {
      if (!token) return;
      const memberId = JSON.parse(atob(token.split('.')[1])).id;
      try {
        const res = await axios.get(`/members/${memberId}/borrowed`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMovies(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBorrowedMovies();
  }, [token]);

  // const returnMovie = async (movieId) => {
  //   const memberId = JSON.parse(atob(token.split('.')[1])).id;
  //   try {
  //     await axios.post(`/movies/${movieId}/return/${memberId}`, {}, {
  //       headers: { Authorization: `Bearer ${token}` }
  //     });
  //     alert('Returned!');
  //     setMovies(movies.filter(m => m._id !== movieId));
  //   } catch (err) {
  //     console.error(err);
  //     alert('Return failed.');
  //   }
  // };
  const returnMovie = async (movieId) => {
    const memberId = JSON.parse(atob(token.split('.')[1])).id;
    try {
      // await axios.delete(`/members/${memberId}/borrowed/${movieId}`, {
      // await axios.delete(`/borrowed/${movieId}`, {
      await axios.delete(`/members/${memberId}/borrowed/${movieId}`, {


        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Returned!');
      setMovies(movies.filter(m => m._id !== movieId));
    } catch (err) {
      console.error(err);
      alert('Return failed.');
    }
  };
  

  return (
    <div style={{ backgroundColor: '#fff', minHeight: '100vh', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.2rem', marginBottom: '30px' }}>
        My Borrowed Movies
      </h1>

      {movies.length === 0 ? (
        <p style={{ textAlign: 'center' }}>You haven't borrowed any movies yet.</p>
      ) : (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '30px'
        }}>
          {movies.map(movie => (
            <div key={movie._id} style={{
              width: '180px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '10px',
              textAlign: 'center',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
              backgroundColor: '#fafafa'
            }}>
              <img
                src={movie.posterUrl}
                alt={movie.title}
                style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: '4px' }}
              />
              <h4 style={{ marginTop: '10px', fontWeight: 'bold' }}>{movie.title}</h4>
              <p>Genre: {movie.genre}</p>
              <button onClick={() => returnMovie(movie._id)} style={{
                marginTop: '8px',
                padding: '6px 12px',
                border: 'none',
                borderRadius: '4px',
                backgroundColor: '#dc3545',
                color: '#fff',
                cursor: 'pointer'
              }}>
                Return
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
