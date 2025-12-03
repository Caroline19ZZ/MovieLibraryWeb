import Movie from '../models/Movie.js';
import Member from '../models/Member.js';

export const getAllMovies = async (req, res, next) => {
  try {
    const { genre, page = 1, limit = 20 } = req.query;
    const filter = genre ? { genre } : {};
    const movies = await Movie.find(filter)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    res.json(movies);
  } catch (err) {
    next(err);
  }
};

export const getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) return res.status(404).send('Movie not found');
    res.json(movie);
  } catch (err) {
    next(err);
  }
};

export const createMovie = async (req, res, next) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json(movie);
  } catch (err) {
    next(err);
  }
};

export const updateMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(movie);
  } catch (err) {
    next(err);
  }
};

export const deleteMovie = async (req, res, next) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
};

// export const borrowMovie = async (req, res, next) => {
//   try {
//     const movie = await Movie.findById(req.params.movieId);
//     const member = await Member.findById(req.params.memberId);
//     if (!movie || !member) return res.status(404).send('Not found');
//     if (movie.availableCopies === 0) return res.status(400).send('No copies available');
//     movie.availableCopies--;
//     movie.borrowCount++;
//     movie.borrowedBy.push(member._id);
//     member.borrowedMovies.push(movie._id);
//     await movie.save();
//     await member.save();
//     res.send('Borrowed successfully');
//   } catch (err) {
//     next(err);
//   }
// };
export const borrowMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.movieId);
    const member = await Member.findById(req.params.memberId);

    if (!movie || !member) return res.status(404).send('Not found');

    // ✅ 已借阅过的不能再次借
    if (member.borrowedMovies.includes(movie._id)) {
      return res.status(400).send('You have already borrowed this movie.');
    }

    if (movie.availableCopies === 0) return res.status(400).send('No copies available');

    movie.availableCopies--;
    movie.borrowCount++;
    movie.borrowedBy.push(member._id);
    member.borrowedMovies.push(movie._id);

    await movie.save();
    await member.save();

    res.send('Borrowed successfully');
  } catch (err) {
    next(err);
  }
};


export const returnMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.movieId);
    const member = await Member.findById(req.params.memberId);
    movie.availableCopies++;
    movie.borrowedBy = movie.borrowedBy.filter(id => !id.equals(member._id));
    member.borrowedMovies = member.borrowedMovies.filter(id => !id.equals(movie._id));
    await movie.save();
    await member.save();
    res.send('Returned successfully');
  } catch (err) {
    next(err);
  }
};
