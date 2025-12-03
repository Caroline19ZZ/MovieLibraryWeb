// import Member from '../models/Member.js';

// export const getAllMembers = async (req, res, next) => {
//   try {
//     const members = await Member.find().populate('borrowedMovies');
//     res.json(members);
//   } catch (err) {
//     next(err);
//   }
// };

// export const getMemberById = async (req, res, next) => {
//   try {
//     const member = await Member.findById(req.params.id).populate('borrowedMovies');
//     if (!member) return res.status(404).send('Not found');
//     res.json(member);
//   } catch (err) {
//     next(err);
//   }
// };

// export const getBorrowedMovies = async (req, res, next) => {
//     try {
//       const member = await Member.findById(req.params.id).populate('borrowedMovies');
//       if (!member) return res.status(404).send('Member not found');
//       res.json(member.borrowedMovies);  // 直接只返回电影列表
//     } catch (err) {
//       next(err);
//     }
//   };
  

// export const deleteMember = async (req, res, next) => {
//   try {
//     await Member.findByIdAndDelete(req.params.id);
//     res.sendStatus(204);
//   } catch (err) {
//     next(err);
//   }
// };
import Member from '../models/Member.js';
import Movie from '../models/Movie.js';

export const getAllMembers = async (req, res, next) => {
  try {
    const members = await Member.find().populate('borrowedMovies');
    res.json(members);
  } catch (err) {
    next(err);
  }
};

export const getMemberById = async (req, res, next) => {
  try {
    const member = await Member.findById(req.params.id).populate('borrowedMovies');
    if (!member) return res.status(404).send('Not found');
    res.json(member);
  } catch (err) {
    next(err);
  }
};

export const getBorrowedMovies = async (req, res, next) => {
  try {
    const member = await Member.findById(req.params.id).populate('borrowedMovies');
    if (!member) return res.status(404).send('Member not found');
    res.json(member.borrowedMovies);
  } catch (err) {
    next(err);
  }
};

export const returnBorrowedMovie = async (req, res, next) => {
  try {
    const { memberId, movieId } = req.params;
    const member = await Member.findById(memberId);
    const movie = await Movie.findById(movieId);
    if (!member || !movie) return res.status(404).send('Member or movie not found');

    member.borrowedMovies = member.borrowedMovies.filter(id => !id.equals(movie._id));
    movie.borrowedBy = movie.borrowedBy.filter(id => !id.equals(member._id));
    movie.availableCopies++;

    await member.save();
    await movie.save();

    res.send('Returned successfully');
  } catch (err) {
    next(err);
  }
};
