import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';

import authRoutes from './src/routes/auth.js';
import movieRoutes from './src/routes/movies.js';
import memberRoutes from './src/routes/members.js';
import errorHandler from './src/middleware/errorHandler.js';

dotenv.config();
const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.get('/debug', (req, res) => {
    res.send('Server is working and responding to /debug');
  });
  
app.use('/api/movies', movieRoutes);
app.use('/api/members', memberRoutes);

app.use(errorHandler);

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => app.listen(process.env.PORT || 5000, () => console.log('Server running')))
//   .catch(err => console.error(err));
mongoose.connect(process.env.MONGO_URI)
  .then(() =>
    app.listen(process.env.PORT || 5000, '0.0.0.0', () => console.log('Server running'))
  )
  .catch(err => console.error(err));
