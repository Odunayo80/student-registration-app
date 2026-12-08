import { useState } from "react";

function App() {
  // 1. State for the input fields
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  // 2. State for the list of students
  const [students, setStudents] = useState([]);

  // 3. Add a new student
  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!name.trim() || !course.trim()) return;

    const newStudent = {
      id: Date.now(),
      name: name,
      course: course,
    };

    setStudents([...students, newStudent]);
    setName("");
    setCourse("");
  };

  // 4. Delete a student
  const handleDeleteStudent = (idToDelete) => {
    const updatedStudents = students.filter(
      (student) => student.id !== idToDelete,
    );
    setStudents(updatedStudents);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Student Registration App</h1>

      {/* Registration Form */}
      <form onSubmit={handleAddStudent} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "10px", padding: "8px" }}
        />

        <input
          type="text"
          placeholder="Enter course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={{ marginRight: "10px", padding: "8px" }}
        />

        <button type="submit" style={{ padding: "8px 16px" }}>
          Register
        </button>
      </form>

      {/* Display Registered Students */}
      <h2>Registered Students ({students.length})</h2>
      <ul>
        {students.map((student) => (
          <li key={student.id} style={{ marginBottom: "10px" }}>
            <strong>{student.name}</strong> — {student.course}{" "}
            <button
              onClick={() => handleDeleteStudent(student.id)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
