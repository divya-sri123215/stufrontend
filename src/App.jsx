import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const response = await getStudents();
    setStudents(response.data);
  };

  const addOrUpdateStudent = async (student) => {
    if (editingStudent) {
      await updateStudent(student.studentId, student);
      setEditingStudent(null);
    } else {
      await addStudent(student);
    }

    loadStudents();
  };

  const editStudent = (student) => {
    setEditingStudent(student);
  };

  const removeStudent = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <StudentForm
        addOrUpdateStudent={addOrUpdateStudent}
        editingStudent={editingStudent}
      />

      <br />

      <StudentTable
        students={students}
        editStudent={editStudent}
        deleteStudent={removeStudent}
      />
    </div>
  );
}

export default App;