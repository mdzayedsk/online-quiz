import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/client";

const initialForm = { question: "", options: ["", "", "", ""], correctAnswer: 0 };

const AdminPage = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get("/quizzes/admin");
      setQuizzes(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const save = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/quizzes/${editingId}`, form);
        toast.success("Question updated");
      } else {
        await api.post("/quizzes", form);
        toast.success("Question created");
      }
      setForm(initialForm);
      setEditingId(null);
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Save failed");
    }
  };

  const edit = (q) => {
    setEditingId(q._id);
    setForm({ question: q.question, options: q.options, correctAnswer: q.correctAnswer });
  };

  const remove = async (id) => {
    try {
      await api.delete(`/quizzes/${id}`);
      toast.success("Deleted");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  if (loading) return <p>Loading admin panel...</p>;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <form className="card space-y-3" onSubmit={save}>
        <h2 className="text-lg font-semibold">{editingId ? "Edit Question" : "Create Question"}</h2>
        <input className="input" placeholder="Question" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} required />
        {form.options.map((opt, i) => (
          <input key={i} className="input" placeholder={`Option ${i + 1}`} value={opt} onChange={(e) => {
            const options = [...form.options];
            options[i] = e.target.value;
            setForm({ ...form, options });
          }} required />
        ))}
        <select className="input" value={form.correctAnswer} onChange={(e) => setForm({ ...form, correctAnswer: Number(e.target.value) })}>
          <option value={0}>Correct answer: Option 1</option>
          <option value={1}>Correct answer: Option 2</option>
          <option value={2}>Correct answer: Option 3</option>
          <option value={3}>Correct answer: Option 4</option>
        </select>
        <button className="btn-primary">{editingId ? "Update" : "Create"}</button>
      </form>
      <div className="card space-y-2">
        <h2 className="text-lg font-semibold">Questions</h2>
        {quizzes.map((q) => (
          <div key={q._id} className="rounded-md border border-slate-700 p-3">
            <p className="mb-2 text-sm">{q.question}</p>
            <div className="flex gap-2">
              <button className="btn-primary text-sm" onClick={() => edit(q)}>Edit</button>
              <button className="btn-danger text-sm" onClick={() => remove(q._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPage;
