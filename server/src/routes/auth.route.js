import express from 'express';
import { loginValidator, registerValidator } from '../validator/auth.validator.js';
import authController from '../controller/auth.controller.js';
import { IdentifyUser } from '../middleware/auth.middleware.js';


const authRouter = express.Router();


authRouter.post('/register', registerValidator, authController.register);
authRouter.post('/login', loginValidator, authController.login);
authRouter.get('/get-me', IdentifyUser, authController.getMe);

export default authRouter;