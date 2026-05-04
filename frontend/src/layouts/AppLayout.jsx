import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AppLayout = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen">
      <nav className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/dashboard" className="text-lg font-semibold text-indigo-400">
            Online Quiz
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/quiz" className="text-sm text-slate-200 hover:text-indigo-300">Quiz</Link>
            <Link to="/dashboard" className="text-sm text-slate-200 hover:text-indigo-300">Dashboard</Link>
            {isAdmin && <Link to="/admin" className="text-sm text-slate-200 hover:text-indigo-300">Admin</Link>}
            <button onClick={onLogout} className="btn-danger text-sm">Logout</button>
          </div>
        </div>
      </nav>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <p className="mb-4 text-sm text-slate-400">Welcome, {user?.name}</p>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
