import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: String,
  classification: String,
  releaseYear: Number,
  totalCopies: Number,
  availableCopies: Number,
  borrowedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Member' }],
  borrowCount: { type: Number, default: 0 },
  posterUrl: String
});

export default mongoose.model('Movie', movieSchema);
