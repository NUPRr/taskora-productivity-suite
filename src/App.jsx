
import { useEffect, useMemo, useState } from "react";

const initialTasks = [
  { id: 1, title: "Complete React assignment", category: "React", description: "Finish the components and styling.", completed: true },
  { id: 2, title: "Learn React fundamentals", category: "React", description: "Revise components, props and hooks.", completed: true },
  { id: 3, title: "Practice JavaScript concepts", category: "JavaScript", description: "Work on arrays, objects and functions.", completed: false },
  { id: 4, title: "Build a mini project", category: "Personal", description: "Apply what you learned in a small project.", completed: false }
];

const inputClass = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-violet-900/30";

const buttonClass = "rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 active:scale-95";

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("taskora_tasks")) || initialTasks;
    } catch {
      return initialTasks;
    }
  });

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("taskora_profile")) || {
        name: "Nupoor Naik",
        email: "nupoor@gmail.com"
      };
    } catch {
      return { name: "Nupoor Naik", email: "nupoor@gmail.com" };
    }
  });

  const [page, setPage] = useState("Dashboard");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [dark, setDark] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "Personal",
    description: ""
  });

  const [profileForm, setProfileForm] = useState(profile);

  useEffect(() => {
    localStorage.setItem("taskora_tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("taskora_profile", JSON.stringify(profile));
  }, [profile]);

  const completed = tasks.filter(task => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const filteredTasks = useMemo(() => {
    if (filter === "Pending") return tasks.filter(task => !task.completed);
    if (filter === "Completed") return tasks.filter(task => task.completed);
    return tasks;
  }, [tasks, filter]);

  const categoryCounts = tasks.reduce((acc, task) => {
    acc[task.category] = (acc[task.category] || 0) + 1;
    return acc;
  }, {});

  function openAddModal() {
    setEditingId(null);
    setForm({ title: "", category: "Personal", description: "" });
    setShowModal(true);
  }

  function openEditModal(task) {
    setEditingId(task.id);
    setForm({
      title: task.title,
      category: task.category,
      description: task.description
    });
    setShowModal(true);
  }

  function saveTask(e) {
    e.preventDefault();
    if (!form.title.trim()) return;

    if (editingId !== null) {
      setTasks(prev =>
        prev.map(task =>
          task.id === editingId ? { ...task, ...form } : task
        )
      );
    } else {
      setTasks(prev => [
        ...prev,
        { id: Date.now(), ...form, completed: false }
      ]);
    }

    setShowModal(false);
    setEditingId(null);
  }

  function deleteTask(id) {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(prev => prev.filter(task => task.id !== id));
    }
  }

  function toggleTask(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function saveProfile(e) {
    e.preventDefault();
    setProfile(profileForm);
    alert("Profile updated successfully!");
  }

  const navigation = [
    { name: "Dashboard", icon: "▦" },
    { name: "My Tasks", icon: "☷" },
    { name: "My Profile", icon: "♙" }
  ];

  const categoryColors = {
    React: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
    JavaScript: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    Personal: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
    College: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
    Internship: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
  };

  const cardClass = "rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900";
  const headingClass = "text-lg font-bold text-slate-900 dark:text-white";
  const subClass = "mt-1 text-sm text-slate-500 dark:text-slate-400";

  return (
    <div className={dark ? "dark" : ""}>
      <div className="flex min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">

        {/* SIDEBAR */}
        <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-slate-200 bg-white px-5 py-7 dark:border-slate-800 dark:bg-slate-900 lg:static">

          <div className="flex items-center gap-3 px-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-xl font-bold text-white shadow-lg shadow-violet-200 dark:shadow-none">
              T
            </div>
            <span className="text-2xl font-extrabold tracking-tight">Taskora</span>
          </div>

          <p className="mb-4 mt-12 px-3 text-xs font-bold tracking-widest text-slate-400">
            WORKSPACE
          </p>

          <nav className="space-y-2">
            {navigation.map(item => (
              <button
                key={item.name}
                onClick={() => setPage(item.name)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  page === item.name
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-200 dark:shadow-none"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>

          <div className="mt-auto space-y-5">
            <button
              onClick={() => setDark(!dark)}
              className="flex w-full items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <span>{dark ? "☀" : "☾"}</span>
              {dark ? "Light appearance" : "Dark appearance"}
            </button>

            <div className="flex items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                {profile.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{profile.name}</p>
                <p className="text-xs text-slate-500">Student</p>
              </div>
              <button
                onClick={() => setPage("My Profile")}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ✎
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN AREA */}
        <main className="min-w-0 flex-1 min-h-screen">

          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-8 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
            <p className="text-sm text-slate-500">
              Workspace <span className="text-slate-300">/</span>{" "}
              <span className="font-semibold text-slate-900 dark:text-white">{page}</span>
            </p>

            <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              All changes saved
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700 dark:bg-violet-900/50 dark:text-violet-300">
                {profile.name.charAt(0).toUpperCase()}
              </div>
            </div>
          </header>

          <div className="mx-auto w-full max-w-7xl flex-1 px-8 py-10">

            {/* DASHBOARD */}
            {page === "Dashboard" && (
              <>
                <div className="mb-9 flex flex-wrap items-center justify-between gap-5">
                  <div>
                    <p className="mb-2 text-xs font-bold tracking-widest text-violet-600">OVERVIEW</p>
                    <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                      Good to see you, {profile.name}!
                    </h1>
                    <p className={subClass}>Here's what's happening with your work today.</p>
                  </div>
                  <button onClick={openAddModal} className={buttonClass}>
                    + Add new task
                  </button>
                </div>

                <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  <StatCard icon="▤" label="Total tasks" value={tasks.length} note="All your tasks" color="bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300" />
                  <StatCard icon="✓" label="Completed" value={completed} note="Successfully finished" color="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300" />
                  <StatCard icon="◷" label="Pending" value={pending} note="Waiting for you" color="bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300" />
                  <StatCard icon="↗" label="Progress" value={`${progress}%`} note="Completion rate" color="bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300" />
                </div>

                <div className="mb-7 grid gap-6 lg:grid-cols-2">
                  <section className={cardClass}>
                    <div className="mb-7 flex items-center justify-between">
                      <div>
                        <h2 className={headingClass}>Your progress</h2>
                        <p className={subClass}>Keep moving forward.</p>
                      </div>
                      <span className="text-3xl font-extrabold text-violet-600">{progress}%</span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-violet-600 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="mt-3 flex justify-between text-xs font-medium text-slate-500">
                      <span>{completed} completed</span>
                      <span>{pending} remaining</span>
                    </div>

                    <div className="mt-8 rounded-xl bg-violet-50 p-4 text-sm text-violet-800 dark:bg-violet-950/40 dark:text-violet-300">
                      ✧ Small steps every day lead to big results.
                    </div>
                  </section>

                  <section className={cardClass}>
                    <h2 className={headingClass}>Task summary</h2>
                    <p className={subClass}>Your current workload.</p>

                    <div className="mt-6 space-y-4">
                      {Object.entries(categoryCounts).map(([category, count]) => (
                        <div key={category} className="flex items-center justify-between border-b border-slate-100 pb-3 text-sm dark:border-slate-800">
                          <div className="flex items-center gap-3">
                            <span className="h-2.5 w-2.5 rounded-full bg-violet-500" />
                            {category}
                          </div>
                          <strong>{count}</strong>
                        </div>
                      ))}
                      {tasks.length === 0 && <p className="text-sm text-slate-500">No tasks added yet.</p>}
                    </div>

                    <button onClick={() => setPage("My Tasks")} className="mt-6 text-sm font-bold text-violet-600 hover:text-violet-800">
                      View all tasks →
                    </button>
                  </section>
                </div>

                <section className={cardClass}>
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h2 className={headingClass}>Recent tasks</h2>
                      <p className={subClass}>Your latest activities.</p>
                    </div>
                    <button onClick={() => setPage("My Tasks")} className="text-sm font-bold text-violet-600">
                      View all →
                    </button>
                  </div>

                  {tasks.slice(-3).reverse().map(task => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      onToggle={toggleTask}
                      onEdit={openEditModal}
                      onDelete={deleteTask}
                      categoryColors={categoryColors}
                    />
                  ))}
                </section>
              </>
            )}

            {/* MY TASKS */}
            {page === "My Tasks" && (
              <>
                <div className="mb-9 flex flex-wrap items-center justify-between gap-5">
                  <div>
                    <p className="mb-2 text-xs font-bold tracking-widest text-violet-600">YOUR WORKSPACE</p>
                    <h1 className="text-3xl font-extrabold">My Tasks</h1>
                    <p className={subClass}>Stay focused. One task at a time.</p>
                  </div>
                  <button onClick={openAddModal} className={buttonClass}>+ Add new task</button>
                </div>

                <section className={cardClass}>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className={headingClass}>Task checklist</h2>
                      <p className={subClass}>Tick a checkbox to update your progress.</p>
                    </div>
                    <span className="rounded-full bg-violet-100 px-4 py-2 text-xs font-bold text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
                      {pending} left
                    </span>
                  </div>

                  <div className="my-6 flex gap-2 border-b border-slate-200 dark:border-slate-800">
                    {["All", "Pending", "Completed"].map(item => (
                      <button
                        key={item}
                        onClick={() => setFilter(item)}
                        className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
                          filter === item
                            ? "border-violet-600 text-violet-600"
                            : "border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white"
                        }`}
                      >
                        {item} {item === "All" ? `(${tasks.length})` : ""}
                      </button>
                    ))}
                  </div>

                  {filteredTasks.map(task => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      onToggle={toggleTask}
                      onEdit={openEditModal}
                      onDelete={deleteTask}
                      categoryColors={categoryColors}
                    />
                  ))}

                  {filteredTasks.length === 0 && (
                    <div className="py-16 text-center">
                      <div className="mb-3 text-4xl text-violet-500">✓</div>
                      <h3 className="font-bold">No tasks here!</h3>
                      <p className={subClass}>Add a task or change your filter.</p>
                    </div>
                  )}
                </section>
              </>
            )}

            {/* MY PROFILE */}
            {page === "My Profile" && (
              <>
                <div className="mb-9">
                  <p className="mb-2 text-xs font-bold tracking-widest text-violet-600">ACCOUNT SETTINGS</p>
                  <h1 className="text-3xl font-extrabold">My Profile</h1>
                  <p className={subClass}>Manage your personal information.</p>
                </div>

                <section className={`${cardClass} max-w-2xl overflow-hidden p-0`}>
                  <div className="h-28 bg-gradient-to-r from-violet-600 via-indigo-500 to-sky-500" />
                  <div className="px-8 pb-8">
                    <div className="-mt-10 mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-violet-100 text-3xl font-bold text-violet-700 dark:border-slate-900 dark:bg-violet-900 dark:text-violet-300">
                      {profile.name.charAt(0).toUpperCase()}
                    </div>

                    <h2 className={headingClass}>Personal details</h2>
                    <p className={subClass}>Update your name and email address below.</p>

                    <form onSubmit={saveProfile} className="mt-7 space-y-5">
                      <div>
                        <label className="mb-2 block text-sm font-semibold">Full name</label>
                        <input
                          className={inputClass}
                          value={profileForm.name}
                          onChange={e => setProfileForm({ ...profileForm, name: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <label className="mb-2 block text-sm font-semibold">Email address</label>
                        <input
                          type="email"
                          className={inputClass}
                          value={profileForm.email}
                          onChange={e => setProfileForm({ ...profileForm, email: e.target.value })}
                          required
                        />
                      </div>

                      <div className="flex flex-wrap justify-end gap-3 pt-3">
                        <button
                          type="button"
                          onClick={() => setProfileForm(profile)}
                          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          Discard changes
                        </button>
                        <button type="submit" className={buttonClass}>Save changes</button>
                      </div>
                    </form>
                  </div>
                </section>
              </>
            )}
          </div>

          <footer className="border-t border-slate-200 px-8 py-5 text-center text-xs text-slate-400 dark:border-slate-800">
            Taskora · Personal Productivity Workspace · Built by Nupoor Naik
          </footer>
        </main>

        {/* ADD / EDIT TASK MODAL */}
        {showModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <form
              onSubmit={saveTask}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl bg-white p-7 shadow-2xl dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="absolute right-5 top-5 text-xl text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                ×
              </button>

              <p className="mb-2 text-xs font-bold tracking-widest text-violet-600">TASK MANAGEMENT</p>
              <h2 className="mb-7 text-2xl font-extrabold">
                {editingId !== null ? "Edit your task" : "Create a task"}
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">Task name</label>
                  <input
                    className={inputClass}
                    placeholder="e.g. Complete React assignment"
                    value={form.title}
                    onChange={e => setForm({ ...form, title: e.target.value })}
                    required
                    autoFocus
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">Category</label>
                  <select
                    className={inputClass}
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                  >
                    <option>React</option>
                    <option>JavaScript</option>
                    <option>Personal</option>
                    <option>College</option>
                    <option>Internship</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">Description (optional)</label>
                  <textarea
                    className={inputClass}
                    rows="3"
                    placeholder="Add a short note about this task..."
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                  />
                </div>
              </div>

              <div className="mt-8 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button type="submit" className={buttonClass}>
                  {editingId !== null ? "Save task" : "Add task"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, note, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-5 flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-xl font-bold ${color}`}>
          {icon}
        </div>
        <span className="text-xs font-medium text-slate-400">TASKORA</span>
      </div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <h2 className="mt-1 text-3xl font-extrabold">{value}</h2>
      <p className="mt-2 text-xs text-slate-400">{note}</p>
    </div>
  );
}

function TaskRow({ task, onToggle, onEdit, onDelete, categoryColors }) {
  return (
    <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 py-5 last:border-0 dark:border-slate-800">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="h-5 w-5 cursor-pointer accent-violet-600"
      />

      <div className="min-w-0 flex-1">
        <p className={`text-sm font-bold ${task.completed ? "text-slate-400 line-through" : "text-slate-800 dark:text-white"}`}>
          {task.title}
        </p>
        <p className="mt-1 text-xs text-slate-400">
          {task.description || "No description added."}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${categoryColors[task.category] || "bg-slate-100 text-slate-600"}`}>
          {task.category}
        </span>
        <span className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
          task.completed
            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
            : "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
        }`}>
          {task.completed ? "Completed" : "Pending"}
        </span>
      </div>

      <div className="flex items-center gap-1">
        <button
          title="Edit task"
          onClick={() => onEdit(task)}
          className="rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-violet-50 hover:text-violet-600 dark:hover:bg-violet-900/30"
        >
          ✎
        </button>
        <button
          title="Delete task"
          onClick={() => onDelete(task.id)}
          className="rounded-lg px-3 py-2 text-sm text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/30"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default App;
