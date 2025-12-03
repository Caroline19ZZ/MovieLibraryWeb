import express from 'express';
import {
  getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie,
  borrowMovie, returnMovie
} from '../controllers/movieController.js';
import verifyToken from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getAllMovies);
router.get('/:id', getMovieById);
router.post('/', verifyToken, createMovie);
router.put('/:id', verifyToken, updateMovie);
router.delete('/:id', verifyToken, deleteMovie);
router.post('/:movieId/borrow/:memberId', verifyToken, borrowMovie);
router.post('/:movieId/return/:memberId', verifyToken, returnMovie);

export default router;
