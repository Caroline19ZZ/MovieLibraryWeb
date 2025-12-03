
import { useEffect, useState } from 'react';
import axios from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [genreFilter, setGenreFilter] = useState('All');
  const { token } = useAuth();

  const fetchMovies = async (genre) => {
    try {
      const url = genre && genre !== 'All' ? `/movies?genre=${genre}` : '/movies';
      const res = await axios.get(url);
      setMovies(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMovies(genreFilter);
  }, [genreFilter]);

  const borrow = async (movieId) => {
    if (!token) {
      alert('Please log in to borrow.');
      return;
    }

    try {
      const memberId = JSON.parse(atob(token.split('.')[1])).id;
      await axios.post(`/movies/${movieId}/borrow/${memberId}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Borrowed!');
      window.location.reload(); 
    } catch (err) {
      const message = err.response?.data || err.message;
      if (message === 'Already borrowed') {
        alert('You have already borrowed this movie.');
      } else if (message === 'No copies available') {
        alert('No copies available for this movie.');
      } else {
        alert('Borrow failed: ' + message);
      }
    }
  };

  return (
    <div style={{ backgroundColor: '#fff', minHeight: '100vh', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '20px' }}>
        Welcome to Caroline's Movie Library
      </h1>

      
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Filter by Genre:</label>
        <select
          value={genreFilter}
          onChange={e => setGenreFilter(e.target.value)}
          style={{ padding: '6px 10px', fontSize: '1rem' }}
        >
          <option value="All">All</option>
          <option value="Animation">Animation</option>
          <option value="Adventure">Adventure</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Musical">Musical</option>
          <option value="Comedy">Comedy</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Action">Action</option>
          <option value="Drama">Drama</option>
        </select>
      </div>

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
            <p>Available: {movie.totalCopies - (movie.borrowedBy?.length || 0)}</p>
            {token && (
              <button onClick={() => borrow(movie._id)} style={{
                marginTop: '8px',
                padding: '6px 12px',
                border: 'none',
                borderRadius: '4px',
                backgroundColor: '#007bff',
                color: '#fff',
                cursor: 'pointer'
              }}>
                Borrow
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
