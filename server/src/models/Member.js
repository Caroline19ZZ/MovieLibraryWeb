import mongoose from 'mongoose';

const memberSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: String,
  phone: String,
  borrowedMovies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Movie' }]
});

export default mongoose.model('Member', memberSchema);
