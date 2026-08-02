import { useState, useEffect } from "react";

function StudentForm({ addOrUpdateStudent, editingStudent }) {
  const [student, setStudent] = useState({
    studentId: "",
    name: "",
    rollNumber: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setStudent(editingStudent);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addOrUpdateStudent(student);

    setStudent({
       studentId: "",
  studentName: "",
  studentRoll: ""
    });
  };

  return (
    <div>
      <h2>Student Form</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="studentId"
          placeholder="Student ID"
          value={student.studentId}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={student.studentName}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="studentRoll"
          placeholder="Roll Number"
          value={student.studentRoll}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          {editingStudent ? "Update Student" : "Add Student"}
        </button>

      </form>
    </div>
  );
}

export default StudentForm;