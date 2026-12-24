
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [studentName, setStudentName] = useState("");
  const [studentScore, setStudentScore] = useState("");
  const [students, setStudents] = useState(() => {
    let savedStudents = localStorage.getItem("students");

    if (savedStudents) {
      return JSON.parse(savedStudents);
    }

    return [];
  });
  const [editingId, setEditingId] = useState(null);
  const [editScore, setEditScore] = useState("");

  const [theme, setTheme] = useState(() => {
  let savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    return savedTheme;
  }

  return "light";
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
  localStorage.setItem("theme", theme);
  }, [theme]);

  function addStudent() {
    if (
      studentName.trim() == "" ||
      studentScore == "" || 
      Number(studentScore) < 0 || 
      Number(studentScore) > 100
    ){
      return;
    }
    let newStudent = {
      id: Date.now(),
      name: studentName.trim(),
      score: Number(studentScore)
    }
    setStudents([...students, newStudent]);
    setStudentName("");
    setStudentScore("");
  }

  function deleteStudent(id) {
    setStudents(students.filter((student) => {
      return student.id != id;
    }));
  }

  function startEditing(student) {
    setEditingId(student.id);
    setEditScore(String(student.score));
  }

  function saveEdit() {
    if(editScore == "" || 
      Number(editScore) < 0 || 
      Number(editScore) > 100){
      return;
    }
    setStudents(students.map((student) => {
      if (student.id == editingId) {
        return {
          ...student,
          score: Number(editScore)
        };
      }
      else {
        return student;
      }
    }));

    setEditingId(null);
  }

  let totalScore = students.reduce((sum, student) => {
    return sum + student.score;
  }, 0);

  let averageScore = students.length > 0 ? (totalScore / students.length).toFixed(2) : 0;

  return (
    <div className={`app ${theme}`}>

      <div className="header">
        <h1>STUDENT SCORE TRACKER</h1>
        <button
          className="theme-button"
          onClick={() => setTheme(theme == "light" ? "dark" : "light")}
        >
          {theme == "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </div>

      <div className="stats">
        <div className="card">
          <p>Number of Students</p>
          <h2>{students.length}</h2>
        </div>

        <div className="card">
          <p>Class Average</p>
          <h2>{averageScore}</h2>
        </div>
      </div>

      <div className="form-section">
        <form className="student-form" onSubmit={(event) => {
          event.preventDefault();
          addStudent();
        }}>
          <input
            type="text"
            placeholder='enter student name'
            value={studentName}
            onChange={(event) => setStudentName(event.target.value)}
          />

          <input
            type="number"
            placeholder='enter student score'
            min="0"
            max="100"
            value={studentScore}
            onChange={(event) => setStudentScore(event.target.value)}
          />

          <button className="add-button" type="submit">Add Student</button>
        </form>
      </div>

      <div className="records-section">
        <h2>Student Records</h2>

        <div className="student-list">
          {students.map((student) => {
            return (
              <div className="card student-row" key={student.id}>

                <div className="student-info">
                  <strong>{student.name}</strong>

                  {editingId == student.id ? (
                    <div>
                      <input
                        className="edit-input"
                        type="number"
                        min="0"
                        max="100"
                        value={editScore}
                        onChange={(event) => setEditScore(event.target.value)}
                      />
                      <button className="save-button" onClick={saveEdit}>Save</button>
                    </div>
                  ) : (
                    <span>Score: {student.score}</span>
                  )}

                  <span className={student.score >= 50 ? "pass" : "fail"}>
                    {student.score >= 50 ? "pass" : "fail"}
                  </span>
                </div>

                <div className="student-actions">
                  <button className="edit-button" onClick={() => startEditing(student)}>Edit</button>
                  <button className="delete-button" onClick={() => deleteStudent(student.id)}>X</button>
                </div>

              </div>
            );
          })}

          {students.length == 0 && (
            <p className="empty-message">No students added yet.</p>
          )}
        </div>
      </div>

    </div>
  )
}

export default App
