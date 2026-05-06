"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { Task } from "@/types";

const statusColors = {
  TODO: "bg-gray-700 text-gray-300",
  IN_PROGRESS: "bg-blue-500/20 text-blue-400",
  DONE: "bg-green-500/20 text-green-400",
};

const statusLabels = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

export default function DashboardPage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [authChecked, setAuthChecked] = useState(false);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"TODO" | "IN_PROGRESS" | "DONE">("TODO");
  const [filter, setFilter] = useState<"ALL" | "TODO" | "IN_PROGRESS" | "DONE">("ALL");

  const fetchTasks = useCallback(async () => {
    try {
      const res = await api.get("/api/tasks");
      setTasks(res.data);
    } catch {
      localStorage.clear();
      router.push("/login");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) { router.push("/login"); return; }
    setName(localStorage.getItem("name") || "");
    setRole(localStorage.getItem("role") || "");
    setAuthChecked(true);
    fetchTasks();
  }, [fetchTasks, router]);

  const openCreate = () => {
    setEditTask(null);
    setTitle("");
    setDescription("");
    setStatus("TODO");
    setShowModal(true);
  };

  const openEdit = (task: Task) => {
    setEditTask(task);
    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);
    setShowModal(true);
  };

  const handleSave = async () => {
    try {
      if (editTask) {
        await api.put(`/api/tasks/${editTask.id}`, { title, description, status });
      } else {
        await api.post("/api/tasks", { title, description, status });
      }
      setShowModal(false);
      setLoading(true);
      await fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this task?")) return;
    await api.delete(`/api/tasks/${id}`);
    setLoading(true);
    await fetchTasks();
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push("/login");
  };

  const filtered = filter === "ALL" ? tasks : tasks.filter((t) => t.status === filter);

  if (!authChecked) return null;

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">FlowDesk</h1>
          <p className="text-gray-400 text-sm">Welcome back, {name}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full font-medium">
            {role}
          </span>
          <button onClick={handleLogout} className="text-gray-400 hover:text-white text-sm transition">
            Sign out
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-2">
            {["ALL", "TODO", "IN_PROGRESS", "DONE"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === f ? "bg-blue-600 text-white" : "bg-gray-800 text-gray-400 hover:text-white"
                }`}
              >
                {f === "ALL" ? "All" : statusLabels[f as keyof typeof statusLabels]}
              </button>
            ))}
          </div>
          <button onClick={openCreate} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
            + New Task
          </button>
        </div>

        {loading ? (
          <div className="text-center text-gray-500 py-20">Loading tasks...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-500 py-20">No tasks yet. Create your first one!</div>
        ) : (
          <div className="grid gap-4">
            {filtered.map((task) => (
              <div key={task.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-start justify-between hover:border-gray-700 transition">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[task.status]}`}>
                      {statusLabels[task.status]}
                    </span>
                  </div>
                  <h3 className="font-semibold text-white mb-1">{task.title}</h3>
                  {task.description && <p className="text-gray-400 text-sm">{task.description}</p>}
                  {task.createdBy && <p className="text-gray-600 text-xs mt-2">Created by {task.createdBy.name}</p>}
                </div>
                <div className="flex gap-2 ml-4">
                  <button onClick={() => openEdit(task)} className="text-gray-400 hover:text-white text-sm px-3 py-1 bg-gray-800 rounded-lg transition">Edit</button>
                  <button onClick={() => handleDelete(task.id)} className="text-red-400 hover:text-red-300 text-sm px-3 py-1 bg-gray-800 rounded-lg transition">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">{editTask ? "Edit Task" : "New Task"}</h2>
            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm mb-1 block">Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Task title" />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1 block">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Optional description" rows={3} />
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-1 block">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="w-full bg-gray-800 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="DONE">Done</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowModal(false)} className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg transition">Cancel</button>
                <button onClick={handleSave} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">{editTask ? "Save Changes" : "Create Task"}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
