import express from 'express';
import { register, login } from '../controllers/authController.js';
import { validateBody } from '../middleware/validate.js';
import Joi from 'joi';

const router = express.Router();

const registerSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
  phone: Joi.string().length(10).required()
});

const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});

router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);

export default router;
