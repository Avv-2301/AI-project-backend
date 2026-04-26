import express from "express";
import { askQuestion } from "../controllers/Chat";

const router = express.Router();

router.post("/chat", askQuestion);

export default router;