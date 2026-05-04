import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const DashboardPage = () => {
  const [results, setResults] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      try {
        const [mine, top] = await Promise.all([api.get("/results/mine"), api.get("/results/leaderboard")]);
        setResults(mine.data);
        setLeaderboard(top.data);
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="card">
        <h3 className="mb-3 text-lg font-semibold">My Attempts</h3>
        {results.length === 0 ? <p className="text-sm text-slate-400">No attempts yet.</p> : (
          <ul className="space-y-2">
            {results.map((r) => (
              <li key={r._id} className="rounded-md border border-slate-700 p-2 text-sm">
                Score: {r.score}/{r.total} - {new Date(r.createdAt).toLocaleString()}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="card">
        <h3 className="mb-3 text-lg font-semibold">Leaderboard</h3>
        <ul className="space-y-2 text-sm">
          {leaderboard.map((item, i) => (
            <li key={item._id} className="rounded-md border border-slate-700 p-2">
              #{i + 1} User {item._id} | Avg: {item.avgScore.toFixed(2)} | Attempts: {item.attempts}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DashboardPage;
