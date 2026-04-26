import { GoogleGenerativeAI } from "@google/generative-ai";
import { Request, Response } from "express";

interface AskQuestionBody {
  question: string;
}

export const askQuestion = async (
  req: Request<{}, {}, AskQuestionBody>,
  res: Response
): Promise<void> => {
  try {
    const { question } = req.body;
    console.log(question);

    const key = process.env.GEMINI_API_KEY;
    const genAI = new GoogleGenerativeAI(key as any);

    if (!question) {
      res.status(400).json({ error: "Question is required" });
      return;
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
    });
    const result = await model.generateContent(question);
    const response = await result.response;

    res.status(200).json({
      answer: response.text(),
    });
  } catch (error: unknown) {
    console.error(error);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
};
