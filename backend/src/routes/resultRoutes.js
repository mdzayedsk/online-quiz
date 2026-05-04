import { Router } from "express";
import { leaderboard, myResults, submitQuiz } from "../controllers/resultController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/submit", protect, submitQuiz);
router.get("/mine", protect, myResults);
router.get("/leaderboard", protect, leaderboard);

export default router;
