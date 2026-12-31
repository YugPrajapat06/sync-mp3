import express from "express";
import cookieParser from 'cookie-parser';
import authRouter from "./routes/auth.route.js";
import roomRouter from "./routes/room.route.js";
import path from 'path';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(express.static("./public"))


app.use('/api/auth', authRouter);
app.use('/api/room', roomRouter);

app.use("*name", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "/public/index.html"))
})

export default app;