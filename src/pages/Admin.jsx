import { useState } from "react";
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const mockStudents = [
    { id: 1, name: "Aarav Sharma", class: "10A", roll: "01", attendance: 92, marks: 85, status: "active", parent: "Rajesh Sharma" },
    { id: 2, name: "Priya Verma", class: "10A", roll: "02", attendance: 78, marks: 62, status: "active", parent: "Sunil Verma" },
    { id: 3, name: "Riya Singh", class: "10B", roll: "03", attendance: 55, marks: 48, status: "active", parent: "Amit Singh" },
    { id: 4, name: "Kunal Mishra", class: "12A", roll: "04", attendance: 96, marks: 91, status: "active", parent: "Deepak Mishra" },
    { id: 5, name: "Sneha Patel", class: "12B", roll: "05", attendance: 88, marks: 74, status: "inactive", parent: "Hiren Patel" },
    { id: 6, name: "Rohan Gupta", class: "9A", roll: "06", attendance: 45, marks: 39, status: "active", parent: "Vivek Gupta" },
    { id: 7, name: "Ananya Das", class: "9A", roll: "07", attendance: 98, marks: 95, status: "active", parent: "Subhash Das" },
    { id: 8, name: "Mohit Yadav", class: "12A", roll: "08", attendance: 70, marks: 58, status: "active", parent: "Ramesh Yadav" },
];

const mockTeachers = [
    { id: 1, name: "Mrs. Kavita Sharma", subject: "Mathematics", class: "10A, 12A", status: "active", exp: "8 yrs" },
    { id: 2, name: "Mr. Suresh Tiwari", subject: "Science", class: "10A, 10B", status: "active", exp: "5 yrs" },
    { id: 3, name: "Mrs. Neha Dubey", subject: "English", class: "9A, 12B", status: "active", exp: "12 yrs" },
    { id: 4, name: "Mr. Alok Jain", subject: "History", class: "9A, 10B", status: "inactive", exp: "3 yrs" },
    { id: 5, name: "Mrs. Pooja Agarwal", subject: "Computer", class: "12A, 12B", status: "active", exp: "6 yrs" },
];

const mockClasses = [
    { id: 1, name: "9A", students: 32, teacher: "Mrs. Neha Dubey", subject: "English" },
    { id: 2, name: "10A", students: 35, teacher: "Mrs. Kavita Sharma", subject: "Mathematics" },
    { id: 3, name: "10B", students: 33, teacher: "Mr. Suresh Tiwari", subject: "Science" },
    { id: 4, name: "12A", students: 28, teacher: "Mrs. Kavita Sharma", subject: "Mathematics" },
    { id: 5, name: "12B", students: 30, teacher: "Mrs. Pooja Agarwal", subject: "Computer" },
];

const mockNotifications = [
    { id: 1, title: "Annual Sports Day", msg: "Annual Sports Day on 5th May 2026 — all students must participate.", type: "info", to: "All", time: "2h ago" },
    { id: 2, title: "Fee Reminder", msg: "Last date for fee submission is 30th April 2026.", type: "warning", to: "All", time: "1d ago" },
    { id: 3, title: "PTM Notice", msg: "Parent-Teacher Meeting scheduled for 28th April at 10 AM.", type: "info", to: "10A", time: "2d ago" },
    { id: 4, title: "Emergency Alert", msg: "School will remain closed tomorrow due to local elections.", type: "danger", to: "All", time: "3d ago" },
];

const mockLogs = [
    { id: 1, user: "Mrs. Kavita Sharma", action: "Marked attendance for 10A", time: "Today 10:05 AM", role: "Teacher" },
    { id: 2, user: "Admin", action: "Added new student Ananya Das", time: "Today 09:30 AM", role: "Admin" },
    { id: 3, user: "Mr. Suresh Tiwari", action: "Updated marks for 10B Science", time: "Yesterday 4:20 PM", role: "Teacher" },
    { id: 4, user: "Mrs. Neha Dubey", action: "Sent message to parents of 9A", time: "Yesterday 2:10 PM", role: "Teacher" },
    { id: 5, user: "Admin", action: "Deactivated account: Sneha Patel", time: "2 days ago", role: "Admin" },
];

const attendanceData = [
    { day: "Mon", present: 142, absent: 18 },
    { day: "Tue", present: 150, absent: 10 },
    { day: "Wed", present: 138, absent: 22 },
    { day: "Thu", present: 155, absent: 5 },
    { day: "Fri", present: 145, absent: 15 },
];

const performanceData = [
    { month: "Jan", avg: 72 },
    { month: "Feb", avg: 68 },
    { month: "Mar", avg: 75 },
    { month: "Apr", avg: 80 },
    { month: "May", avg: 78 },
    { month: "Jun", avg: 83 },
];

const classPerf = [
    { name: "9A", avg: 71 },
    { name: "10A", avg: 85 },
    { name: "10B", avg: 63 },
    { name: "12A", avg: 88 },
    { name: "12B", avg: 74 },
];

const roleData = [
    { name: "Students", value: 158, color: "#6366f1" },
    { name: "Teachers", value: 5, color: "#22c55e" },
    { name: "Parents", value: 148, color: "#f59e0b" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const Badge = ({ children, color }) => {
    const colors = {
        green: { bg: "#dcfce7", text: "#166534" },
        red: { bg: "#fee2e2", text: "#991b1b" },
        blue: { bg: "#dbeafe", text: "#1e40af" },
        yellow: { bg: "#fef9c3", text: "#854d0e" },
        gray: { bg: "#f1f5f9", text: "#475569" },
        purple: { bg: "#ede9fe", text: "#5b21b6" },
    };
    const c = colors[color] || colors.gray;
    return (
        <span style={{
            background: c.bg, color: c.text,
            padding: "2px 10px", borderRadius: 99,
            fontSize: 12, fontWeight: 600, whiteSpace: "nowrap"
        }}>{children}</span>
    );
};

const StatCard = ({ label, value, sub, color, icon }) => (
    <div style={{
        background: "#fff", borderRadius: 12, padding: "20px 24px",
        boxShadow: "0 1px 4px rgba(0,0,0,.08)", borderTop: `4px solid ${color}`,
        flex: 1, minWidth: 160
    }}>
        <div style={{ fontSize: 28, marginBottom: 4 }}>{icon}</div>
        <div style={{ fontSize: 28, fontWeight: 700, color }}>{value}</div>
        <div style={{ fontSize: 14, color: "#64748b", marginTop: 2 }}>{label}</div>
        {sub && <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>{sub}</div>}
    </div>
);

// ─── Modals ───────────────────────────────────────────────────────────────────

const Modal = ({ title, onClose, children }) => (
    <div style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
        display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999
    }}>
        <div style={{
            background: "#fff", borderRadius: 16, padding: 28,
            width: "100%", maxWidth: 480, boxShadow: "0 8px 32px rgba(0,0,0,.18)"
        }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{title}</h3>
                <button onClick={onClose} style={styles.closeBtn}>✕</button>
            </div>
            {children}
        </div>
    </div>
);

// ─── Sections ─────────────────────────────────────────────────────────────────

function Overview() {
    const weakStudents = mockStudents.filter(s => s.attendance < 60 || s.marks < 50);
    return (
        <div>
            <h2 style={styles.sectionTitle}>System Overview</h2>

            {/* Stat Cards */}
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
                <StatCard label="Total Students" value={158} color="#6366f1" icon="👥" sub="+3 this month" />
                <StatCard label="Total Teachers" value={5} color="#22c55e" icon="🧑‍🏫" sub="All active" />
                <StatCard label="Avg Attendance" value="87%" color="#f59e0b" icon="📅" sub="This week" />
                <StatCard label="Avg Performance" value="76%" color="#ef4444" icon="📊" sub="This term" />
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
                <div style={styles.card}>
                    <div style={styles.cardTitle}>Weekly Attendance</div>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={attendanceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Bar dataKey="present" fill="#6366f1" radius={[4, 4, 0, 0]} name="Present" />
                            <Bar dataKey="absent" fill="#f87171" radius={[4, 4, 0, 0]} name="Absent" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div style={styles.card}>
                    <div style={styles.cardTitle}>Performance Trend</div>
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={performanceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                            <YAxis domain={[50, 100]} tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Line type="monotone" dataKey="avg" stroke="#6366f1" strokeWidth={2} dot={{ r: 4 }} name="Avg Marks" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Class Performance + Pie */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
                <div style={styles.card}>
                    <div style={styles.cardTitle}>Class-wise Performance</div>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={classPerf} layout="vertical">
                            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
                            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={36} />
                            <Tooltip />
                            <Bar dataKey="avg" fill="#22c55e" radius={[0, 4, 4, 0]} name="Avg %" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div style={styles.card}>
                    <div style={styles.cardTitle}>User Distribution</div>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie data={roleData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                                {roleData.map((e, i) => <Cell key={i} fill={e.color} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Weak Students Alert */}
            <div style={styles.card}>
                <div style={styles.cardTitle}>⚠️ Students Needing Attention</div>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.thead}>
                            {["Student", "Class", "Attendance", "Marks", "Issue"].map(h => <th key={h} style={styles.th}>{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {weakStudents.map(s => (
                            <tr key={s.id} style={styles.tr}>
                                <td style={styles.td}>{s.name}</td>
                                <td style={styles.td}>{s.class}</td>
                                <td style={styles.td}>
                                    <span style={{ color: s.attendance < 60 ? "#ef4444" : "#22c55e", fontWeight: 600 }}>{s.attendance}%</span>
                                </td>
                                <td style={styles.td}>
                                    <span style={{ color: s.marks < 50 ? "#ef4444" : "#f59e0b", fontWeight: 600 }}>{s.marks}</span>
                                </td>
                                <td style={styles.td}>
                                    {s.attendance < 60 && <Badge color="red">Low Attendance</Badge>}
                                    {s.marks < 50 && <Badge color="yellow">Low Marks</Badge>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function UserManagement() {
    const [tab, setTab] = useState("students");
    const [students, setStudents] = useState(mockStudents);
    const [teachers, setTeachers] = useState(mockTeachers);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: "", class: "", parent: "", subject: "", exp: "" });

    const filteredStudents = students.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.class.toLowerCase().includes(search.toLowerCase())
    );
    const filteredTeachers = teachers.filter(t =>
        t.name.toLowerCase().includes(search.toLowerCase())
    );

    const toggleStudentStatus = (id) =>
        setStudents(prev => prev.map(s => s.id === id ? { ...s, status: s.status === "active" ? "inactive" : "active" } : s));
    const deleteStudent = (id) => setStudents(prev => prev.filter(s => s.id !== id));
    const toggleTeacherStatus = (id) =>
        setTeachers(prev => prev.map(t => t.id === id ? { ...t, status: t.status === "active" ? "inactive" : "active" } : t));

    const addStudent = () => {
        if (!form.name || !form.class) return;
        setStudents(prev => [...prev, { id: Date.now(), name: form.name, class: form.class, roll: String(prev.length + 1).padStart(2, "0"), attendance: 100, marks: 0, status: "active", parent: form.parent }]);
        setForm({ name: "", class: "", parent: "", subject: "", exp: "" });
        setShowModal(false);
    };

    return (
        <div>
            <h2 style={styles.sectionTitle}>User Management</h2>

            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                {["students", "teachers"].map(t => (
                    <button key={t} onClick={() => { setTab(t); setSearch(""); }}
                        style={{ ...styles.tabBtn, ...(tab === t ? styles.tabBtnActive : {}) }}>
                        {t === "students" ? "👥 Students" : "🧑‍🏫 Teachers"}
                    </button>
                ))}
                <div style={{ flex: 1 }} />
                <input style={styles.searchInput} placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} />
                <button style={styles.addBtn} onClick={() => setShowModal(true)}>+ Add {tab === "students" ? "Student" : "Teacher"}</button>
            </div>

            {tab === "students" && (
                <div style={styles.card}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.thead}>
                                {["#", "Name", "Class", "Parent", "Attendance", "Marks", "Status", "Actions"].map(h => <th key={h} style={styles.th}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.map(s => (
                                <tr key={s.id} style={styles.tr}>
                                    <td style={styles.td}>{s.roll}</td>
                                    <td style={styles.td}><strong>{s.name}</strong></td>
                                    <td style={styles.td}><Badge color="purple">{s.class}</Badge></td>
                                    <td style={styles.td}><span style={{ color: "#64748b" }}>{s.parent}</span></td>
                                    <td style={styles.td}><span style={{ color: s.attendance < 60 ? "#ef4444" : s.attendance < 75 ? "#f59e0b" : "#22c55e", fontWeight: 600 }}>{s.attendance}%</span></td>
                                    <td style={styles.td}><span style={{ color: s.marks < 50 ? "#ef4444" : "#1e40af", fontWeight: 600 }}>{s.marks}</span></td>
                                    <td style={styles.td}><Badge color={s.status === "active" ? "green" : "red"}>{s.status}</Badge></td>
                                    <td style={styles.td}>
                                        <div style={{ display: "flex", gap: 6 }}>
                                            <button onClick={() => toggleStudentStatus(s.id)} style={styles.actionBtn}>{s.status === "active" ? "Deactivate" : "Activate"}</button>
                                            <button onClick={() => deleteStudent(s.id)} style={{ ...styles.actionBtn, background: "#fee2e2", color: "#991b1b" }}>Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {tab === "teachers" && (
                <div style={styles.card}>
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.thead}>
                                {["Name", "Subject", "Classes", "Experience", "Status", "Actions"].map(h => <th key={h} style={styles.th}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTeachers.map(t => (
                                <tr key={t.id} style={styles.tr}>
                                    <td style={styles.td}><strong>{t.name}</strong></td>
                                    <td style={styles.td}>{t.subject}</td>
                                    <td style={styles.td}><Badge color="blue">{t.class}</Badge></td>
                                    <td style={styles.td}>{t.exp}</td>
                                    <td style={styles.td}><Badge color={t.status === "active" ? "green" : "red"}>{t.status}</Badge></td>
                                    <td style={styles.td}>
                                        <button onClick={() => toggleTeacherStatus(t.id)} style={styles.actionBtn}>{t.status === "active" ? "Deactivate" : "Activate"}</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {showModal && (
                <Modal title={`Add New ${tab === "students" ? "Student" : "Teacher"}`} onClose={() => setShowModal(false)}>
                    {tab === "students" ? (
                        <>
                            <input style={styles.formInput} placeholder="Full Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                            <input style={styles.formInput} placeholder="Class (e.g. 10A) *" value={form.class} onChange={e => setForm({ ...form, class: e.target.value })} />
                            <input style={styles.formInput} placeholder="Parent Name" value={form.parent} onChange={e => setForm({ ...form, parent: e.target.value })} />
                        </>
                    ) : (
                        <>
                            <input style={styles.formInput} placeholder="Full Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                            <input style={styles.formInput} placeholder="Subject *" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                            <input style={styles.formInput} placeholder="Experience (e.g. 5 yrs)" value={form.exp} onChange={e => setForm({ ...form, exp: e.target.value })} />
                        </>
                    )}
                    <div style={{ display: "flex", gap: 10, marginTop: 16, justifyContent: "flex-end" }}>
                        <button onClick={() => setShowModal(false)} style={styles.cancelBtn}>Cancel</button>
                        <button onClick={addStudent} style={styles.submitBtn}>Add</button>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function ClassManagement() {
    const [classes, setClasses] = useState(mockClasses);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: "", teacher: "", subject: "" });

    const addClass = () => {
        if (!form.name) return;
        setClasses(prev => [...prev, { id: Date.now(), name: form.name, students: 0, teacher: form.teacher, subject: form.subject }]);
        setForm({ name: "", teacher: "", subject: "" });
        setShowModal(false);
    };

    return (
        <div>
            <h2 style={styles.sectionTitle}>Class & Section Management</h2>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
                <button style={styles.addBtn} onClick={() => setShowModal(true)}>+ Add Class</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
                {classes.map(c => (
                    <div key={c.id} style={{ ...styles.card, borderLeft: "4px solid #6366f1" }}>
                        <div style={{ fontSize: 22, fontWeight: 800, color: "#6366f1", marginBottom: 8 }}>Class {c.name}</div>
                        <div style={{ fontSize: 13, color: "#64748b", marginBottom: 4 }}>👨‍🎓 {c.students} Students</div>
                        <div style={{ fontSize: 13, color: "#64748b", marginBottom: 4 }}>🧑‍🏫 {c.teacher}</div>
                        <div style={{ fontSize: 13, color: "#64748b" }}>📚 {c.subject}</div>
                        <button onClick={() => setClasses(prev => prev.filter(x => x.id !== c.id))}
                            style={{ ...styles.actionBtn, marginTop: 12, background: "#fee2e2", color: "#991b1b" }}>
                            Remove
                        </button>
                    </div>
                ))}
            </div>
            {showModal && (
                <Modal title="Add New Class" onClose={() => setShowModal(false)}>
                    <input style={styles.formInput} placeholder="Class Name (e.g. 11A) *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    <input style={styles.formInput} placeholder="Class Teacher" value={form.teacher} onChange={e => setForm({ ...form, teacher: e.target.value })} />
                    <input style={styles.formInput} placeholder="Main Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                    <div style={{ display: "flex", gap: 10, marginTop: 16, justifyContent: "flex-end" }}>
                        <button onClick={() => setShowModal(false)} style={styles.cancelBtn}>Cancel</button>
                        <button onClick={addClass} style={styles.submitBtn}>Add Class</button>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function AttendanceControl() {
    const [filter, setFilter] = useState("All");
    const classes = ["All", ...new Set(mockStudents.map(s => s.class))];
    const filtered = filter === "All" ? mockStudents : mockStudents.filter(s => s.class === filter);

    return (
        <div>
            <h2 style={styles.sectionTitle}>Attendance Control</h2>
            <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
                {classes.map(c => (
                    <button key={c} onClick={() => setFilter(c)}
                        style={{ ...styles.tabBtn, ...(filter === c ? styles.tabBtnActive : {}) }}>
                        {c}
                    </button>
                ))}
                <div style={{ flex: 1 }} />
                <button style={styles.addBtn}>⬇ Download CSV</button>
                <button style={{ ...styles.addBtn, background: "#ef4444" }}>⬇ Download PDF</button>
            </div>
            <div style={styles.card}>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.thead}>
                            {["Student", "Class", "Attendance %", "Status", "Manual Correction"].map(h => <th key={h} style={styles.th}>{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(s => (
                            <tr key={s.id} style={styles.tr}>
                                <td style={styles.td}><strong>{s.name}</strong></td>
                                <td style={styles.td}><Badge color="purple">{s.class}</Badge></td>
                                <td style={styles.td}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                        <div style={{ flex: 1, background: "#f1f5f9", borderRadius: 99, height: 8 }}>
                                            <div style={{ width: `${s.attendance}%`, background: s.attendance < 60 ? "#ef4444" : s.attendance < 75 ? "#f59e0b" : "#22c55e", height: 8, borderRadius: 99 }} />
                                        </div>
                                        <span style={{ fontSize: 13, fontWeight: 600, minWidth: 36 }}>{s.attendance}%</span>
                                    </div>
                                </td>
                                <td style={styles.td}>
                                    <Badge color={s.attendance >= 75 ? "green" : s.attendance >= 60 ? "yellow" : "red"}>
                                        {s.attendance >= 75 ? "Good" : s.attendance >= 60 ? "Average" : "Critical"}
                                    </Badge>
                                </td>
                                <td style={styles.td}>
                                    <input type="number" min={0} max={100} defaultValue={s.attendance}
                                        style={{ width: 70, padding: "4px 8px", borderRadius: 6, border: "1px solid #e2e8f0", fontSize: 13 }} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function Reports() {
    return (
        <div>
            <h2 style={styles.sectionTitle}>Reports & Performance</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
                <div style={styles.card}>
                    <div style={styles.cardTitle}>Class-wise Average Marks</div>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={classPerf}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Bar dataKey="avg" fill="#6366f1" radius={[4, 4, 0, 0]} name="Avg Marks" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div style={styles.card}>
                    <div style={styles.cardTitle}>Monthly Performance Trend</div>
                    <ResponsiveContainer width="100%" height={220}>
                        <LineChart data={performanceData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                            <YAxis domain={[50, 100]} tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Line type="monotone" dataKey="avg" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} name="Avg %" />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div style={styles.card}>
                <div style={styles.cardTitle}>Student-wise Performance Report</div>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.thead}>
                            {["Student", "Class", "Marks", "Attendance", "Grade", "Remark"].map(h => <th key={h} style={styles.th}>{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {mockStudents.map(s => {
                            const grade = s.marks >= 90 ? "A+" : s.marks >= 80 ? "A" : s.marks >= 70 ? "B" : s.marks >= 60 ? "C" : s.marks >= 50 ? "D" : "F";
                            const remark = s.marks < 50 || s.attendance < 60 ? "Needs Improvement" : s.marks >= 85 ? "Excellent" : "Satisfactory";
                            return (
                                <tr key={s.id} style={styles.tr}>
                                    <td style={styles.td}><strong>{s.name}</strong></td>
                                    <td style={styles.td}><Badge color="purple">{s.class}</Badge></td>
                                    <td style={styles.td}><strong>{s.marks}</strong></td>
                                    <td style={styles.td}>{s.attendance}%</td>
                                    <td style={styles.td}><Badge color={grade === "F" ? "red" : grade === "A+" || grade === "A" ? "green" : "blue"}>{grade}</Badge></td>
                                    <td style={styles.td}><span style={{ color: remark === "Needs Improvement" ? "#ef4444" : remark === "Excellent" ? "#22c55e" : "#64748b", fontSize: 13 }}>{remark}</span></td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function Notifications() {
    const [notifs, setNotifs] = useState(mockNotifications);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ title: "", msg: "", to: "All", type: "info" });

    const typeColor = { info: "blue", warning: "yellow", danger: "red" };
    const typeBg = { info: "#dbeafe", warning: "#fef9c3", danger: "#fee2e2" };

    const sendNotif = () => {
        if (!form.title || !form.msg) return;
        setNotifs(prev => [{ id: Date.now(), ...form, time: "Just now" }, ...prev]);
        setForm({ title: "", msg: "", to: "All", type: "info" });
        setShowModal(false);
    };

    return (
        <div>
            <h2 style={styles.sectionTitle}>Notification System</h2>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
                <button style={styles.addBtn} onClick={() => setShowModal(true)}>+ Send Notification</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {notifs.map(n => (
                    <div key={n.id} style={{ ...styles.card, background: typeBg[n.type], borderLeft: `4px solid ${n.type === "info" ? "#3b82f6" : n.type === "warning" ? "#f59e0b" : "#ef4444"}` }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <div>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                                    <strong style={{ fontSize: 15 }}>{n.title}</strong>
                                    <Badge color={typeColor[n.type]}>{n.type.toUpperCase()}</Badge>
                                    <Badge color="gray">To: {n.to}</Badge>
                                </div>
                                <div style={{ fontSize: 14, color: "#374151" }}>{n.msg}</div>
                                <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 6 }}>{n.time}</div>
                            </div>
                            <button onClick={() => setNotifs(prev => prev.filter(x => x.id !== n.id))} style={styles.closeBtn}>✕</button>
                        </div>
                    </div>
                ))}
            </div>
            {showModal && (
                <Modal title="Send New Notification" onClose={() => setShowModal(false)}>
                    <input style={styles.formInput} placeholder="Title *" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                    <textarea style={{ ...styles.formInput, minHeight: 80, resize: "vertical" }} placeholder="Message *" value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} />
                    <select style={styles.formInput} value={form.to} onChange={e => setForm({ ...form, to: e.target.value })}>
                        <option>All</option>
                        {mockClasses.map(c => <option key={c.id}>{c.name}</option>)}
                    </select>
                    <select style={styles.formInput} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                        <option value="info">Info</option>
                        <option value="warning">Warning</option>
                        <option value="danger">Emergency / Alert</option>
                    </select>
                    <div style={{ display: "flex", gap: 10, marginTop: 16, justifyContent: "flex-end" }}>
                        <button onClick={() => setShowModal(false)} style={styles.cancelBtn}>Cancel</button>
                        <button onClick={sendNotif} style={styles.submitBtn}>Send</button>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function Security() {
    return (
        <div>
            <h2 style={styles.sectionTitle}>Security & Activity Logs</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                <StatCard label="Active Sessions" value={12} color="#6366f1" icon="🔐" />
                <StatCard label="Failed Logins" value={3} color="#ef4444" icon="⚠️" sub="Last 24h" />
            </div>
            <div style={styles.card}>
                <div style={styles.cardTitle}>Recent Activity Log</div>
                <table style={styles.table}>
                    <thead>
                        <tr style={styles.thead}>
                            {["User", "Role", "Action", "Time"].map(h => <th key={h} style={styles.th}>{h}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {mockLogs.map(l => (
                            <tr key={l.id} style={styles.tr}>
                                <td style={styles.td}><strong>{l.user}</strong></td>
                                <td style={styles.td}><Badge color={l.role === "Admin" ? "purple" : "blue"}>{l.role}</Badge></td>
                                <td style={styles.td}>{l.action}</td>
                                <td style={styles.td}><span style={{ fontSize: 12, color: "#94a3b8" }}>{l.time}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function Settings() {
    const [school, setSchool] = useState({ name: "Delhi Public School", city: "New Delhi", phone: "+91 11 2345 6789", email: "admin@dps.edu.in", principal: "Dr. Meena Kapoor" });
    const [saved, setSaved] = useState(false);
    const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
    return (
        <div>
            <h2 style={styles.sectionTitle}>Settings</h2>
            <div style={styles.card}>
                <div style={styles.cardTitle}>🏫 School Information</div>
                {[
                    ["School Name", "name", "text"],
                    ["City", "city", "text"],
                    ["Phone", "phone", "tel"],
                    ["Email", "email", "email"],
                    ["Principal Name", "principal", "text"],
                ].map(([label, key, type]) => (
                    <div key={key} style={{ marginBottom: 16 }}>
                        <label style={{ fontSize: 13, color: "#64748b", display: "block", marginBottom: 4 }}>{label}</label>
                        <input type={type} value={school[key]} onChange={e => setSchool({ ...school, [key]: e.target.value })}
                            style={{ ...styles.formInput, marginBottom: 0 }} />
                    </div>
                ))}
                <button onClick={save} style={styles.submitBtn}>
                    {saved ? "✅ Saved!" : "Save Changes"}
                </button>
            </div>
        </div>
    );
}

// ─── Main Component ────────────────────────────────────────────────────────────

const navItems = [
    { key: "overview", label: "📊 Overview" },
    { key: "users", label: "👥 Users" },
    { key: "classes", label: "🏫 Classes" },
    { key: "attendance", label: "📅 Attendance" },
    { key: "reports", label: "📝 Reports" },
    { key: "notifications", label: "🔔 Notifications" },
    { key: "security", label: "🛡️ Security" },
    { key: "settings", label: "⚙️ Settings" },
];

export default function AdminDashboard() {
    const [active, setActive] = useState("overview");

    const renderSection = () => {
        switch (active) {
            case "overview": return <Overview />;
            case "users": return <UserManagement />;
            case "classes": return <ClassManagement />;
            case "attendance": return <AttendanceControl />;
            case "reports": return <Reports />;
            case "notifications": return <Notifications />;
            case "security": return <Security />;
            case "settings": return <Settings />;
            default: return <Overview />;
        }
    };

    return (
        <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Segoe UI', sans-serif", background: "#f8fafc" }}>
            {/* Sidebar */}
            <aside style={{
                width: 220, background: "#1e1b4b", padding: "24px 0",
                display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh"
            }}>
                <div style={{ padding: "0 20px 24px", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
                    <div style={{ color: "#fff", fontSize: 18, fontWeight: 800 }}>🏫 SchoolAdmin</div>
                    <div style={{ color: "#a5b4fc", fontSize: 12, marginTop: 2 }}>Super Control Panel</div>
                </div>
                <nav style={{ padding: "12px 0", flex: 1 }}>
                    {navItems.map(item => (
                        <button key={item.key} onClick={() => setActive(item.key)}
                            style={{
                                display: "block", width: "100%", textAlign: "left",
                                padding: "10px 20px", border: "none", cursor: "pointer",
                                fontSize: 14, fontWeight: active === item.key ? 600 : 400,
                                background: active === item.key ? "rgba(99,102,241,.25)" : "transparent",
                                color: active === item.key ? "#c7d2fe" : "#94a3b8",
                                borderLeft: active === item.key ? "3px solid #6366f1" : "3px solid transparent",
                            }}>
                            {item.label}
                        </button>
                    ))}
                </nav>
                <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,.1)" }}>
                    <div style={{ color: "#a5b4fc", fontSize: 12 }}>Logged in as</div>
                    <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>Admin</div>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: "32px 36px", overflow: "auto" }}>
                {renderSection()}
            </main>
        </div>
    );
}

// ─── Shared Styles ─────────────────────────────────────────────────────────────

const styles = {
    sectionTitle: { fontSize: 22, fontWeight: 800, marginBottom: 24, color: "#1e1b4b" },
    card: { background: "#fff", borderRadius: 12, padding: "20px 24px", boxShadow: "0 1px 4px rgba(0,0,0,.08)", marginBottom: 0 },
    cardTitle: { fontSize: 15, fontWeight: 700, color: "#334155", marginBottom: 16 },
    table: { width: "100%", borderCollapse: "collapse" },
    thead: { background: "#f8fafc" },
    th: { padding: "10px 14px", textAlign: "left", fontSize: 12, color: "#94a3b8", borderBottom: "1px solid #f1f5f9", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".5px" },
    tr: { borderBottom: "1px solid #f8fafc" },
    td: { padding: "12px 14px", fontSize: 14, verticalAlign: "middle" },
    tabBtn: { padding: "8px 16px", border: "1px solid #e2e8f0", borderRadius: 8, background: "#fff", cursor: "pointer", fontSize: 13, color: "#64748b" },
    tabBtnActive: { background: "#6366f1", color: "#fff", borderColor: "#6366f1" },
    searchInput: { padding: "8px 14px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, width: 200 },
    addBtn: { padding: "8px 18px", background: "#6366f1", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 },
    actionBtn: { padding: "5px 12px", background: "#ede9fe", color: "#5b21b6", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 },
    formInput: { width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 14, marginBottom: 12, boxSizing: "border-box", display: "block" },
    submitBtn: { padding: "10px 24px", background: "#6366f1", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 600 },
    cancelBtn: { padding: "10px 24px", background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 },
    closeBtn: { background: "none", border: "none", fontSize: 16, cursor: "pointer", color: "#94a3b8", padding: 4 },
};
