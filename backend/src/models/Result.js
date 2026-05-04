import mongoose from "mongoose";

const resultSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    score: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 },
    quizIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Quiz", required: true }]
  },
  { timestamps: true }
);

const Result = mongoose.model("Result", resultSchema);
export default Result;
