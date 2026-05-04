import { Router } from "express";
import {
  createQuiz,
  deleteQuiz,
  getAdminQuizzes,
  getQuizzes,
  updateQuiz
} from "../controllers/quizController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", protect, getQuizzes);
router.get("/admin", protect, authorize("admin"), getAdminQuizzes);
router.post("/", protect, authorize("admin"), createQuiz);
router.put("/:id", protect, authorize("admin"), updateQuiz);
router.delete("/:id", protect, authorize("admin"), deleteQuiz);

export default router;
