import { useState, useEffect, useRef } from "react";
import {
  Plus,
  Trash2,
  Pencil,
  Check,
  X,
  Circle,
  CheckCircle2,
  ListFilter,
  Inbox,
  ClipboardList,
} from "lucide-react";
import "./App.css";

const STORAGE_KEY = "tasktracker_tasks";

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function TaskTracker() {
  const [tasks, setTasks] = useState<any[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const editRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    if (editingId && editRef.current) editRef.current.focus();
  }, [editingId]);

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      {
        id: generateId(),
        text: trimmed,
        completed: false,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
    setInput("");
    inputRef.current?.focus();
  };

  const deleteTask = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const toggleTask = (id: string) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );

  const startEdit = (task: any) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const commitEdit = (id: string) => {
    const trimmed = editText.trim();
    if (trimmed)
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t)),
      );
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  const filtered = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "incomplete") return !t.completed;
    return true;
  });

  const counts = {
    all: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    incomplete: tasks.filter((t) => !t.completed).length,
  };

  const filters = [
    { key: "all", label: "All", icon: <ListFilter size={13} /> },
    { key: "completed", label: "Completed", icon: <CheckCircle2 size={13} /> },
    { key: "incomplete", label: "Incomplete", icon: <Circle size={13} /> },
  ];

  return (
    <div className="app">
      <header className="header">
        <p className="eyebrow">Productivity Tool</p>
        <h1 className="title">
          Task <em>Tracker</em>
        </h1>
      </header>

      <div className="card">
        <div className="input-area">
          <input
            ref={inputRef}
            className="task-input"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button className="add-btn" onClick={addTask}>
            <Plus size={16} /> Add
          </button>
        </div>

        <div className="filters">
          {filters.map((f) => (
            <button
              key={f.key}
              className={`filter-btn${filter === f.key ? " active" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.icon} {f.label}
              <span className="badge">
                {counts[f.key as keyof typeof counts]}
              </span>
            </button>
          ))}
        </div>

        <ul className="task-list">
          {filtered.length === 0 ? (
            <li className="empty">
              {tasks.length === 0 ? (
                <>
                  <ClipboardList size={38} />
                  <span>No tasks yet — add one above!</span>
                </>
              ) : (
                <>
                  <Inbox size={38} />
                  <span>No {filter} tasks.</span>
                </>
              )}
            </li>
          ) : (
            filtered.map((task) => (
              <li key={task.id} className="task-item">
                <button
                  className={`toggle-btn${task.completed ? " done" : ""}`}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed ? (
                    <CheckCircle2 size={20} />
                  ) : (
                    <Circle size={20} />
                  )}
                </button>

                {editingId === task.id ? (
                  <input
                    ref={editRef}
                    className="edit-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                ) : (
                  <span className={`task-text${task.completed ? " done" : ""}`}>
                    {task.text}
                  </span>
                )}

                <div className="actions">
                  {editingId === task.id ? (
                    <>
                      <button
                        className="icon-btn ok"
                        onClick={() => commitEdit(task.id)}
                      >
                        <Check size={15} />
                      </button>
                      <button className="icon-btn no" onClick={cancelEdit}>
                        <X size={15} />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="icon-btn edit"
                        onClick={() => startEdit(task)}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        className="icon-btn del"
                        onClick={() => deleteTask(task.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
