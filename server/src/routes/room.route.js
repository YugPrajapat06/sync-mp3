import express from 'express';
import roomController from '../controller/room.controller.js';
import { IdentifyUser } from '../middleware/auth.middleware.js';
import audioUpload from '../middleware/multer.middleware.js';

const roomRouter = express.Router();

roomRouter.post('/create', IdentifyUser, roomController.createRoom);
roomRouter.get('/get/:id', IdentifyUser, roomController.getRoom);
roomRouter.post('/join/:roomId', IdentifyUser, roomController.joinRoom);
roomRouter.post('/add-song/:roomId', IdentifyUser, audioUpload.single("audio"), roomController.addSong);

export default roomRouter;