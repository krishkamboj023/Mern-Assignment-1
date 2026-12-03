import { useState } from "react";

const STUDENTS = [
  { name: "Rahul Sharma", rollNo: "101", course: "MCA" },
  { name: "Priya Singh", rollNo: "102", course: "BCA" },
  { name: "Aman Verma", rollNo: "103", course: "B.Tech" },
];

const initials = (name) => name.split(" ").map((w) => w[0]).join("");

function StudentCard({ name, rollNo, course }) {
  const [present, setPresent] = useState(false);
  const [marks, setMarks] = useState(0);

  return (
    <article className="card student">
      <div className="who">
        <div className="avatar" aria-hidden="true">{initials(name)}</div>
        <div>
          <h2>{name}</h2>
          <p className="meta">Roll no. {rollNo} · {course}</p>
        </div>
      </div>

      <div className="row">
        <span className={present ? "badge ok" : "badge bad"}>{present ? "Present" : "Absent"}</span>
        <button className="btn ghost" onClick={() => setPresent(!present)}>
          Mark {present ? "absent" : "present"}
        </button>
      </div>

      <div className="marks">
        <button className="btn ghost round" onClick={() => setMarks(Math.max(0, marks - 1))}
          disabled={marks === 0} aria-label={`Subtract one mark from ${name}`}>−1</button>
        <div className="score" aria-live="polite"><strong>{marks}</strong><span>marks</span></div>
        <button className="btn round" onClick={() => setMarks(marks + 1)}
          aria-label={`Add one mark to ${name}`}>+1</button>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <div className="topbar"><span>Assignment 1 · Question 2</span></div>
      <header className="hero">
        <h1>Student Attendance</h1>
        <p>Mark who is in class and keep a running score for each student.</p>
      </header>
      <main className="wrap">
        <div className="grid">
          {STUDENTS.map((s) => <StudentCard key={s.rollNo} {...s} />)}
        </div>
      </main>
    </>
  );
}
