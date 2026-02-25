import { useState, useEffect } from "react";

// API data
const API_DATA = [
  { id: 1, name: "Leanne Graham" },
  { id: 2, name: "Ervin Howell" },
  { id: 3, name: "Clementine Bauch" },
  { id: 4, name: "Patricia Lebsack" },
  { id: 5, name: "Chelsey Dietrich" },
  { id: 6, name: "Mrs. Dennis Schulist" },
  { id: 7, name: "Kurtis Weissnat" },
  { id: 8, name: "Nicholas Runolfsdottir V" },
  { id: 9, name: "Glenna Reichert" },
  { id: 10, name: "Clementina DuBuque" },
];

// Add attendance % to each student
function addAttendance(students) {
  const attendanceData = [95, 82, 67, 74, 88, 45, 91, 53, 76, 69];

  return students.map((student, index) => ({
    ...student,
    attendance: attendanceData[index],
  }));
}

// css
const styles = {
  page: {
    minHeight: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
    fontFamily: "Segoe UI",
    color: "white",
    padding: "40px",
    boxSizing: "border-box",
  },

  title: {
    fontSize: "28px",
    marginBottom: "20px",
  },

  buttonRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "25px",
    flexWrap: "wrap",
  },

  button: (active) => ({
    padding: "8px 16px",
    borderRadius: "20px",
    border: "1px solid white",
    background: active ? "#7c3aed" : "transparent",
    color: "white",
    cursor: "pointer",
  }),

  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "rgba(255,255,255,0.05)",
  },

  th: {
    textAlign: "left",
    padding: "15px",
    borderBottom: "1px solid rgba(255,255,255,0.2)",
  },

  td: {
    padding: "15px",
  },

  row: (attendance, selected) => ({
    background: selected
      ? "rgba(124,58,237,0.4)"
      : attendance >= 75
      ? "rgba(0,255,0,0.15)"
      : "rgba(255,0,0,0.15)",
    cursor: "pointer",
  }),

  badge: (attendance) => ({
    background: attendance >= 75 ? "#16a34a" : "#dc2626",
    padding: "5px 12px",
    borderRadius: "12px",
  }),

  center: {
    textAlign: "center",
    padding: "20px",
  },

  selectedBox: {
    marginTop: "20px",
    padding: "15px",
    background: "rgba(255,255,255,0.1)",
  },
};

export default function App() {

  const [students, setStudents] = useState([]); // it is a useState variable used to store all students
  const [filter, setFilter] = useState("all");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showLowAttendance, setShowLowAttendance] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sortDesc, setSortDesc] = useState(true);

  // Load data
  useEffect(() => {
    setStudents(addAttendance(API_DATA));
    setLoading(false);
  }, []);

  // Filter students
  let displayedStudents = students;

  if (showLowAttendance)
    displayedStudents = students.filter(s => s.attendance < 75);
  else if (filter === "present")
    displayedStudents = students.filter(s => s.attendance >= 75);
  else if (filter === "absent")
    displayedStudents = students.filter(s => s.attendance < 75);

  // Sort students
  displayedStudents = [...displayedStudents].sort((a, b) =>
    sortDesc ? b.attendance - a.attendance : a.attendance - b.attendance
  );

  const selected = students.find(s => s.id === selectedStudent);

  return (
    <div style={styles.page}>

      <h1 style={styles.title}>Student Attendance Viewer</h1>

      <div style={styles.buttonRow}>

        <button
          style={styles.button(filter === "all")}
          onClick={() => {
            setFilter("all");
            setShowLowAttendance(false);
          }}
        >
          All
        </button>

        <button
          style={styles.button(filter === "present")}
          onClick={() => {
            setFilter("present");
            setShowLowAttendance(false);
          }}
        >
          Present
        </button>

        <button
          style={styles.button(filter === "absent")}
          onClick={() => {
            setFilter("absent");
            setShowLowAttendance(false);
          }}
        >
          Absent
        </button>

        <button
          style={styles.button(showLowAttendance)}
          onClick={() => setShowLowAttendance(!showLowAttendance)}
        >
          Show Low Attendance
        </button>

        <button
          style={styles.button(false)}
          onClick={() => setSortDesc(!sortDesc)}
        >
          Sort Attendance
        </button>

      </div>

      {loading && <div style={styles.center}>Loading...</div>}

      {!loading && (
        <table style={styles.table}>

          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Attendance</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>

          <tbody>
            {displayedStudents.map(student => (
              <tr
                key={student.id}
                style={styles.row(student.attendance, selectedStudent === student.id)}
                onClick={() => setSelectedStudent(student.id)}
              >
                <td style={styles.td}>{student.name}</td>
                <td style={styles.td}>{student.attendance}%</td>
                <td style={styles.td}>
                  <span style={styles.badge(student.attendance)}>
                    {student.attendance >= 75 ? "Present" : "Absent"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      )}

      {selected && (
        <div style={styles.selectedBox}>
          Selected Student: {selected.name} ({selected.attendance}%)
        </div>
      )}

    </div>
  );
}