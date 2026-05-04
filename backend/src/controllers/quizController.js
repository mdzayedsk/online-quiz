import Quiz from "../models/Quiz.js";

export const getQuizzes = async (_req, res, next) => {
  try {
    const quizzes = await Quiz.find().sort({ createdAt: -1 });
    const sanitized = quizzes.map((q) => ({
      _id: q._id,
      question: q.question,
      options: q.options
    }));
    res.json(sanitized);
  } catch (error) {
    next(error);
  }
};

export const getAdminQuizzes = async (_req, res, next) => {
  try {
    const quizzes = await Quiz.find().sort({ createdAt: -1 });
    res.json(quizzes);
  } catch (error) {
    next(error);
  }
};

export const createQuiz = async (req, res, next) => {
  try {
    const { question, options, correctAnswer } = req.body;
    const quiz = await Quiz.create({ question, options, correctAnswer });
    res.status(201).json(quiz);
  } catch (error) {
    next(error);
  }
};

export const updateQuiz = async (req, res, next) => {
  try {
    const updated = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) {
      const err = new Error("Quiz not found");
      err.statusCode = 404;
      throw err;
    }
    res.json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteQuiz = async (req, res, next) => {
  try {
    const deleted = await Quiz.findByIdAndDelete(req.params.id);
    if (!deleted) {
      const err = new Error("Quiz not found");
      err.statusCode = 404;
      throw err;
    }
    res.json({ message: "Quiz deleted" });
  } catch (error) {
    next(error);
  }
};
