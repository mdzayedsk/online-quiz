import Quiz from "../models/Quiz.js";
import Result from "../models/Result.js";

export const submitQuiz = async (req, res, next) => {
  try {
    const { answers } = req.body;
    if (!Array.isArray(answers) || answers.length === 0) {
      const err = new Error("Answers are required");
      err.statusCode = 400;
      throw err;
    }

    const ids = answers.map((a) => a.quizId);
    const quizzes = await Quiz.find({ _id: { $in: ids } });
    const quizMap = new Map(quizzes.map((q) => [String(q._id), q]));

    let score = 0;
    for (const item of answers) {
      const quiz = quizMap.get(String(item.quizId));
      if (quiz && quiz.correctAnswer === item.selectedAnswer) {
        score += 1;
      }
    }

    const result = await Result.create({
      userId: req.user.id,
      score,
      total: quizzes.length,
      quizIds: quizzes.map((q) => q._id)
    });

    res.status(201).json({ score, total: quizzes.length, resultId: result._id });
  } catch (error) {
    next(error);
  }
};

export const myResults = async (req, res, next) => {
  try {
    const results = await Result.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(results);
  } catch (error) {
    next(error);
  }
};

export const leaderboard = async (_req, res, next) => {
  try {
    const top = await Result.aggregate([
      { $group: { _id: "$userId", avgScore: { $avg: "$score" }, attempts: { $sum: 1 } } },
      { $sort: { avgScore: -1 } },
      { $limit: 10 }
    ]);
    res.json(top);
  } catch (error) {
    next(error);
  }
};
