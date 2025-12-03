// import express from 'express';
// import { getAllMembers, getMemberById, deleteMember, getBorrowedMovies } from '../controllers/memberController.js';
// import verifyToken from '../middleware/authMiddleware.js';

// const router = express.Router();

// router.get('/', verifyToken, getAllMembers);
// router.get('/:id', verifyToken, getMemberById);
// router.delete('/:id', verifyToken, deleteMember);
// router.get('/:id/borrowed', verifyToken, getBorrowedMovies);


// export default router;
// import express from 'express';
// import {
//   getAllMembers,
//   getMemberById,
//   getBorrowedMovies,
//   returnBorrowedMovie /
// } from '../controllers/memberController.js';
// import verifyToken from '../middleware/authMiddleware.js';

// const router = express.Router();

// router.get('/', verifyToken, getAllMembers);
// router.get('/:id', verifyToken, getMemberById);
// router.get('/:id/borrowed', verifyToken, getBorrowedMovies);
// router.delete('/:memberId/borrowed/:movieId', verifyToken, returnBorrowedMovie); 

// export default router;
import express from 'express';
import {
  getAllMembers,
  getMemberById,
  getBorrowedMovies,
  returnBorrowedMovie
} from '../controllers/memberController.js';
import verifyToken from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, getAllMembers);
router.get('/:id', verifyToken, getMemberById);
router.get('/:id/borrowed', verifyToken, getBorrowedMovies);
router.delete('/:memberId/borrowed/:movieId', verifyToken, returnBorrowedMovie);

export default router;
