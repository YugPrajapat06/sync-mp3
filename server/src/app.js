import express from "express";
import cookieParser from 'cookie-parser';
import authRouter from "./routes/auth.route.js";
import roomRouter from "./routes/room.route.js";

const app = express();

app.use(express.json());
app.use(cookieParser());


app.use('/api/auth', authRouter);
app.use('/api/room', roomRouter);

export default app;