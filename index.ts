import express, { Request, Response } from "express";
import http from "http";
import dotenv from "dotenv";
import connectDB from "./src/config/DbConnection";
import cors from "cors";
dotenv.config();
import authRoutes from "./src/routes/Auth";
import chatRoutes from './src/routes/Chat';
import cookieParser from "cookie-parser";


const app = express();
const port: number = Number(process.env.PORT) || 4001;
connectDB();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

app.get("/", (req: Request, res: Response) => {
  return res.json({
    success: true,
    message: "Your server is up and running.... for AI",
  });
});

const server = http.createServer(app);

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port} for AI`);
});
