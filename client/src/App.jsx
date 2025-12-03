// import { Routes, Route } from 'react-router-dom';
// import Login from './pages/Login.jsx';
// import Register from './pages/Register.jsx';
// import Movies from './pages/Movies.jsx';
// import MyBorrowed from './pages/MyBorrowed.jsx';
// import ProtectedRoute from './components/ProtectedRoute.jsx';

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Movies />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
//       <Route
//         path="/my-borrowed"
//         element={
//           <ProtectedRoute>
//             <MyBorrowed />
//           </ProtectedRoute>
//         }
//       />
//     </Routes>
//   );
// }
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Movies from './pages/Movies.jsx';
import MyBorrowed from './pages/MyBorrowed.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Movies />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/my" element={<ProtectedRoute><MyBorrowed /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

