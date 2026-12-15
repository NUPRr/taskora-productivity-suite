import { useEffect, useMemo, useState } from "react";
import "./App.css";

const initialTasks = [
{ id: 1, title: "Complete React assignment", category: "React", description: "Finish the components and styling.", completed: true },
{ id: 2, title: "Learn React fundamentals", category: "React", description: "Revise components, props and hooks.", completed: true },
{ id: 3, title: "Practice JavaScript concepts", category: "JavaScript", description: "Work on arrays, objects and functions.", completed: false },
{ id: 4, title: "Build a mini project", category: "Personal", description: "Apply what you learned in a small project.", completed: false }
];

function App() {
const [tasks, setTasks] = useState(() => {
return JSON.parse(localStorage.getItem("taskora_tasks")) || initialTasks;
});

const [profile, setProfile] = useState(() => {
return JSON.parse(localStorage.getItem("taskora_profile")) || {
name: "Nupoor Naik",
email: "nupoor@gmail.com"
};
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
if (filter === "Pending") {
return tasks.filter(task => !task.completed);
}
if (filter === "Completed") {
return tasks.filter(task => task.completed);
}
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
{
id: Date.now(),
...form,
completed: false
}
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
task.id === id
? { ...task, completed: !task.completed }
: task
)
);
}

function saveProfile(e) {
e.preventDefault();
setProfile(profileForm);
alert("Profile updated successfully!");
}

function navigate(nextPage) {
setPage(nextPage);
}

return (
<div className={`app ${dark ? "dark" : ""}`}>

{/* SIDEBAR */}
<aside className="sidebar">
<div className="brand">
<div className="brand-icon">T</div>
<span>Taskora</span>
</div>

<p className="side-heading">WORKSPACE</p>

<nav>
<button
className={page === "Dashboard" ? "nav-link active" : "nav-link"}
onClick={() => navigate("Dashboard")}
>
<span>▦</span> Dashboard
</button>

<button
className={page === "My Tasks" ? "nav-link active" : "nav-link"}
onClick={() => navigate("My Tasks")}
>
<span>☷</span> My Tasks
</button>

<button
className={page === "My Profile" ? "nav-link active" : "nav-link"}
onClick={() => navigate("My Profile")}
>
<span>♙</span> My Profile
</button>
</nav>

<div className="sidebar-bottom">
<button className="theme-button" onClick={() => setDark(!dark)}>
<span>{dark ? "☀" : "☾"}</span>
{dark ? "Light appearance" : "Dark appearance"}
</button>

<div className="user-info">
<div className="avatar">{profile.name.charAt(0).toUpperCase()}</div>
<div className="user-text">
<strong>{profile.name}</strong>
<small>Student</small>
</div>
<button
className="edit-profile"
onClick={() => navigate("My Profile")}
>
✎
</button>
</div>
</div>
</aside>

{/* MAIN AREA */}
<main className="main">

<header className="topbar">
<div>
<span className="muted">Workspace</span>
<span className="breadcrumb"> / {page}</span>
</div>

<div className="saved-status">
<span className="green-dot"></span>
All changes saved
<div className="top-avatar">
{profile.name.charAt(0).toUpperCase()}
</div>
</div>
</header>

<div className="content">

{/* DASHBOARD */}
{page === "Dashboard" && (
<>
<div className="page-header">
<div>
<p className="eyebrow">OVERVIEW</p>
<h1>Good to see you, {profile.name}!</h1>
<p className="subtitle">
Here's what's happening with your work today.
</p>
</div>

<button className="primary-button" onClick={openAddModal}>
+ Add new task
</button>
</div>

<div className="stats-grid">
<StatCard icon="▤" label="Total tasks" value={tasks.length} note="All your tasks" color="purple" />
<StatCard icon="✓" label="Completed" value={completed} note="Successfully finished" color="green" />
<StatCard icon="◷" label="Pending" value={pending} note="Waiting for you" color="orange" />
<StatCard icon="↗" label="Progress" value={`${progress}%`} note="Completion rate" color="blue" />
</div>

<div className="dashboard-grid">
<section className="panel progress-panel">
<div className="panel-heading">
<div>
<h2>Your progress</h2>
<p>Keep moving forward.</p>
</div>
<strong className="progress-number">{progress}%</strong>
</div>

<div className="progress-track">
<div
className="progress-fill"
style={{ width: `${progress}%` }}
></div>
</div>

<div className="progress-labels">
<span>{completed} completed</span>
<span>{pending} remaining</span>
</div>

<div className="panel-tip">
<span>✧</span>
Small steps every day lead to big results.
</div>
</section>

<section className="panel summary-panel">
<h2>Task summary</h2>
<p>Your current workload.</p>

<div className="category-list">
{Object.entries(categoryCounts).map(([category, count]) => (
<div className="category-row" key={category}>
<div>
<span className={`category-dot ${category.toLowerCase()}`}></span>
{category}
</div>
<strong>{count}</strong>
</div>
))}

{tasks.length === 0 && <p>No tasks added yet.</p>}
</div>

<button
className="text-button"
onClick={() => navigate("My Tasks")}
>
View all tasks ›
</button>
</section>
</div>

<section className="panel recent-panel">
<div className="section-title">
<div>
<h2>Recent tasks</h2>
<p>Your latest activities.</p>
</div>
<button className="text-button" onClick={() => navigate("My Tasks")}>
View all ›
</button>
</div>

{tasks.slice(-3).reverse().map(task => (
<TaskRow
key={task.id}
task={task}
onToggle={toggleTask}
onEdit={openEditModal}
onDelete={deleteTask}
/>
))}
</section>
</>
)}

{/* MY TASKS */}
{page === "My Tasks" && (
<>
<div className="page-header">
<div>
<p className="eyebrow">YOUR WORKSPACE</p>
<h1>My Tasks</h1>
<p className="subtitle">
Stay focused. One task at a time.
</p>
</div>
<button className="primary-button" onClick={openAddModal}>
+ Add new task
</button>
</div>

<section className="panel tasks-panel">
<div className="section-title">
<div>
<h2>Task checklist</h2>
<p>Tick a checkbox to update your progress.</p>
</div>
<span className="remaining-badge">{pending} left</span>
</div>

<div className="filter-tabs">
{["All", "Pending", "Completed"].map(item => (
<button
key={item}
className={filter === item ? "filter active-filter" : "filter"}
onClick={() => setFilter(item)}
>
{item}
{item === "All" ? ` (${tasks.length})` : ""}
</button>
))}
</div>

<div className="task-list">
{filteredTasks.map(task => (
<TaskRow
key={task.id}
task={task}
onToggle={toggleTask}
onEdit={openEditModal}
onDelete={deleteTask}
/>
))}

{filteredTasks.length === 0 && (
<div className="empty-state">
<div>✓</div>
<h3>No tasks here!</h3>
<p>Add a task or change your filter.</p>
</div>
)}
</div>
</section>
</>
)}

{/* MY PROFILE */}
{page === "My Profile" && (
<>
<div className="page-header">
<div>
<p className="eyebrow">ACCOUNT SETTINGS</p>
<h1>My Profile</h1>
<p className="subtitle">
Manage your personal information.
</p>
</div>
</div>

<section className="profile-card">
<div className="profile-banner"></div>
<div className="profile-body">
<div className="profile-avatar">
{profile.name.charAt(0).toUpperCase()}
</div>

<h2>Personal details</h2>
<p>Update your name and email address below.</p>

<form className="profile-form" onSubmit={saveProfile}>
<label>Full name</label>
<input
value={profileForm.name}
onChange={e => setProfileForm({
...profileForm,
name: e.target.value
})}
required
/>

<label>Email address</label>
<input
type="email"
value={profileForm.email}
onChange={e => setProfileForm({
...profileForm,
email: e.target.value
})}
required
/>

<div className="form-actions">
<button
type="button"
className="secondary-button"
onClick={() => setProfileForm(profile)}
>
✕ Discard changes
</button>
<button className="primary-button" type="submit">
▣ Save changes
</button>
</div>
</form>
</div>
</section>
</>
)}
</div>

<footer>
Taskora <span>·</span> Personal Productivity Workspace
<span>·</span> Built by Nupoor Naik
</footer>
</main>

{/* ADD / EDIT TASK MODAL */}
{showModal && (
<div className="modal-overlay" onClick={() => setShowModal(false)}>
<form className="modal" onSubmit={saveTask} onClick={e => e.stopPropagation()}>
<button
type="button"
className="close-modal"
onClick={() => setShowModal(false)}
>
×
</button>

<p className="eyebrow">NEW TASK</p>
<h2>{editingId !== null ? "Edit your task" : "Create a task"}</h2>

<label>Task name</label>
<input
placeholder="e.g. Complete React assignment"
value={form.title}
onChange={e => setForm({ ...form, title: e.target.value })}
required
autoFocus
/>

<label>Category</label>
<select
value={form.category}
onChange={e => setForm({ ...form, category: e.target.value })}
>
<option>React</option>
<option>JavaScript</option>
<option>Personal</option>
<option>College</option>
<option>Internship</option>
</select>

<label>Description (optional)</label>
<textarea
placeholder="Add a short note about this task..."
value={form.description}
onChange={e => setForm({ ...form, description: e.target.value })}
/>

<div className="modal-actions">
<button
type="button"
className="secondary-button"
onClick={() => setShowModal(false)}
>
Cancel
</button>
<button className="primary-button" type="submit">
+ {editingId !== null ? "Save task" : "Add task"}
</button>
</div>
</form>
</div>
)}
</div>
);
}

function StatCard({ icon, label, value, note, color }) {
return (
<div className="stat-card">
<div className={`stat-icon ${color}`}>{icon}</div>
<div>
<p>{label}</p>
<h2>{value}</h2>
<small>{note}</small>
</div>
</div>
);
}

function TaskRow({ task, onToggle, onEdit, onDelete }) {
return (
<div className="task-row">
<input
type="checkbox"
checked={task.completed}
onChange={() => onToggle(task.id)}
/>

<div className="task-details">
<strong className={task.completed ? "task-completed" : ""}>
{task.title}
</strong>
<small>{task.description || "No description added."}</small>
</div>

<div className="task-tags">
<span className={`tag ${task.category.toLowerCase()}`}>
{task.category}
</span>
<span className={`tag ${task.completed ? "done" : "pending"}`}>
{task.completed ? "Completed" : "Pending"}
</span>
</div>

<div className="task-actions">
<button title="Edit task" onClick={() => onEdit(task)}>✎</button>
<button title="Delete task" onClick={() => onDelete(task.id)}>♧</button>
</div>
</div>
);
}

export default App;