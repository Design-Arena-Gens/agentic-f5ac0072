'use client';

import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";

type TaskCategory =
  | "Scrim"
  | "Tournament"
  | "Content"
  | "Sponsor"
  | "Ops";

type TaskStatus = "Queued" | "Drafting" | "Scheduled" | "Shipped";

type Task = {
  id: string;
  title: string;
  owner: string;
  category: TaskCategory;
  dueDate: string;
  status: TaskStatus;
  priority: "Low" | "Medium" | "High";
  notes: string;
};

const defaultTasks: Task[] = [
  {
    id: "1",
    title: "BGMI Team Alpha · Scrim lobby sync",
    owner: "Nitin",
    category: "Scrim",
    dueDate: new Date().toISOString().slice(0, 10),
    status: "Scheduled",
    priority: "High",
    notes: "Send lobby code + health pack reminder at 7:40 PM."
  },
  {
    id: "2",
    title: "Valorant roster check-in clip",
    owner: "Chirag",
    category: "Content",
    dueDate: new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    status: "Drafting",
    priority: "Medium",
    notes: "Auto-queue caption template + sponsor tags."
  },
  {
    id: "3",
    title: "Anubis Cup registration follow-up",
    owner: "Aisha",
    category: "Tournament",
    dueDate: new Date(Date.now() + 2 * 86400000)
      .toISOString()
      .slice(0, 10),
    status: "Queued",
    priority: "High",
    notes: "Ping captains + share group code tomorrow 2 PM."
  }
];

const categories: { label: TaskCategory; color: string }[] = [
  { label: "Scrim", color: "from-neon-blue to-neon-green" },
  { label: "Tournament", color: "from-neon-pink to-neon-blue" },
  { label: "Content", color: "from-neon-green to-neon-yellow" },
  { label: "Sponsor", color: "from-neon-pink to-neon-yellow" },
  { label: "Ops", color: "from-slate-700 to-slate-900" }
];

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskCategory | "All">("All");
  const [draft, setDraft] = useState<Omit<Task, "id">>({
    title: "",
    owner: "",
    category: "Scrim",
    dueDate: new Date().toISOString().slice(0, 10),
    status: "Queued",
    priority: "Medium",
    notes: ""
  });

  useEffect(() => {
    const cached = window.localStorage.getItem("squad-tasks");
    if (cached) {
      try {
        setTasks(JSON.parse(cached));
      } catch {
        setTasks(defaultTasks);
      }
    } else {
      setTasks(defaultTasks);
    }
  }, []);

  useEffect(() => {
    if (tasks.length) {
      window.localStorage.setItem("squad-tasks", JSON.stringify(tasks));
    }
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === "All") {
      return tasks;
    }
    return tasks.filter((task) => task.category === filter);
  }, [tasks, filter]);

  function handleAddTask() {
    if (!draft.title.trim()) return;
    const id = crypto.randomUUID();
    const next: Task = { ...draft, id };
    setTasks((prev) => [next, ...prev]);
    setDraft((prev) => ({
      ...prev,
      title: "",
      notes: ""
    }));
  }

  function handleStatusChange(id: string, status: TaskStatus) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  }

  function handleDelete(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <section className="glass relative overflow-hidden border border-white/10 p-8 shadow-glow">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-heading text-xs uppercase tracking-[0.5em] text-neon-blue">
            Mission planner
          </p>
          <h2 className="font-heading text-3xl text-white">
            WhatsApp drop queue
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("All")}
            className={clsx(
              "rounded-full px-4 py-2 text-xs uppercase tracking-wider transition",
              filter === "All"
                ? "bg-neon-green text-slate-950"
                : "bg-white/5 text-white/70 hover:bg-white/10"
            )}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.label}
              onClick={() => setFilter(category.label)}
              className={clsx(
                "rounded-full px-4 py-2 text-xs uppercase tracking-wider transition",
                filter === category.label
                  ? "bg-white text-slate-950"
                  : "bg-white/5 text-white/70 hover:bg-white/10"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>
      </header>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.03] p-10 text-center text-sm text-white/60">
              Nothing queued. Spin up a mission to keep the squad buzzing.
            </div>
          ) : (
            filteredTasks.map((task) => (
              <article
                key={task.id}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-950/70 to-slate-900/60 p-6 transition hover:border-neon-blue/30 hover:shadow-glow"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-xl text-white">
                      {task.title}
                    </h3>
                    <p className="text-xs uppercase tracking-widest text-white/50">
                      {task.category} · Owner · {task.owner}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <select
                      value={task.status}
                      onChange={(event) =>
                        handleStatusChange(
                          task.id,
                          event.target.value as TaskStatus
                        )
                      }
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs uppercase tracking-wider text-white outline-none backdrop-blur"
                    >
                      <option value="Queued">Queued</option>
                      <option value="Drafting">Drafting</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Shipped">Shipped</option>
                    </select>
                    <button
                      onClick={() => handleDelete(task.id)}
                      className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs uppercase tracking-wider text-white/70 transition hover:bg-white/20"
                    >
                      Archive
                    </button>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 text-sm text-slate-300 md:grid-cols-2">
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-white/50">
                      Drop time
                    </p>
                    <p>{new Date(task.dueDate).toLocaleDateString()}</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                    <p className="text-[10px] uppercase tracking-[0.4em] text-white/50">
                      Priority
                    </p>
                    <p>{task.priority}</p>
                  </div>
                </div>
                <p className="mt-4 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-white/70">
                  {task.notes}
                </p>
              </article>
            ))
          )}
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-heading text-xl text-white">Launch a play</h3>
          <p className="mt-2 text-sm text-white/60">
            Draft an automation-ready task. SquadCommand keeps it synced and
            ready to drop inside WhatsApp when you need it.
          </p>
          <div className="mt-4 space-y-3">
            <input
              className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none focus:border-neon-blue/60"
              placeholder="Task title · e.g. 'Scrim lobby briefing'"
              value={draft.title}
              onChange={(event) =>
                setDraft((prev) => ({ ...prev, title: event.target.value }))
              }
            />
            <div className="grid gap-3 md:grid-cols-2">
              <input
                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none focus:border-neon-blue/60"
                placeholder="Owner / Point person"
                value={draft.owner}
                onChange={(event) =>
                  setDraft((prev) => ({ ...prev, owner: event.target.value }))
                }
              />
              <select
                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none focus:border-neon-blue/60"
                value={draft.category}
                onChange={(event) =>
                  setDraft((prev) => ({
                    ...prev,
                    category: event.target.value as TaskCategory
                  }))
                }
              >
                {categories.map((category) => (
                  <option key={category.label} value={category.label}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <input
                type="date"
                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none focus:border-neon-blue/60"
                value={draft.dueDate}
                onChange={(event) =>
                  setDraft((prev) => ({ ...prev, dueDate: event.target.value }))
                }
              />
              <select
                className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none focus:border-neon-blue/60"
                value={draft.priority}
                onChange={(event) =>
                  setDraft((prev) => ({
                    ...prev,
                    priority: event.target.value as Task["priority"]
                  }))
                }
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <textarea
              className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white outline-none focus:border-neon-blue/60"
              rows={4}
              placeholder="Notes · triggers, templates, attachments"
              value={draft.notes}
              onChange={(event) =>
                setDraft((prev) => ({ ...prev, notes: event.target.value }))
              }
            />
            <button
              onClick={handleAddTask}
              className="w-full rounded-xl bg-gradient-to-r from-neon-green via-neon-blue to-neon-pink px-4 py-3 text-sm font-semibold uppercase tracking-widest text-slate-900 shadow-glow transition hover:opacity-90"
            >
              Add to WhatsApp launchpad
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
