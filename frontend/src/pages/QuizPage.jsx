import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const QUIZ_SECONDS = 120;

const QuizPage = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_SECONDS);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchQuizzes = async () => {
    try {
      const { data } = await api.get("/quizzes");
      setQuizzes(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch quiz");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  useEffect(() => {
    if (loading || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [loading, timeLeft]);

  const submit = async () => {
    setSubmitting(true);
    try {
      const payload = quizzes.map((q) => ({ quizId: q._id, selectedAnswer: answers[q._id] ?? -1 }));
      const { data } = await api.post("/results/submit", { answers: payload });
      toast.success(`Score: ${data.score}/${data.total}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (timeLeft === 0 && quizzes.length > 0) submit();
  }, [timeLeft]);

  const timerText = useMemo(() => `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, "0")}`, [timeLeft]);

  if (loading) return <p>Loading quiz...</p>;

  return (
    <div className="space-y-4">
      <div className="card flex items-center justify-between">
        <h2 className="text-xl font-semibold">Quiz Attempt</h2>
        <span className="rounded-md bg-slate-800 px-3 py-1 text-sm">Time Left: {timerText}</span>
      </div>
      {quizzes.map((quiz, index) => (
        <div key={quiz._id} className="card">
          <p className="mb-3 font-medium">{index + 1}. {quiz.question}</p>
          <div className="grid gap-2">
            {quiz.options.map((option, optionIndex) => (
              <label key={option} className="flex cursor-pointer items-center gap-2 rounded-md border border-slate-700 p-2">
                <input
                  type="radio"
                  name={quiz._id}
                  checked={answers[quiz._id] === optionIndex}
                  onChange={() => setAnswers((prev) => ({ ...prev, [quiz._id]: optionIndex }))}
                />
                {option}
              </label>
            ))}
          </div>
        </div>
      ))}
      <button className="btn-primary" onClick={submit} disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Quiz"}
      </button>
    </div>
  );
};

export default QuizPage;
