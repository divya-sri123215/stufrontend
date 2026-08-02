function StudentTable({ students, editStudent, deleteStudent }) {
  return (
    <div>
      <h2>Student List</h2>

      <table border="1" cellPadding="10" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Roll Number</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length > 0 ? (
            students.map((student) => (
              <tr key={student.studentId}>
                <td>{student.studentId}</td>
                <td>{student.studentName}</td>
                <td>{student.studentRoll}</td>
                <td>
                  <button
                className="edit"
                 onClick={() => editStudent(student)}
                  >
                Edit
                </button>

                 <button
               className="delete"
               onClick={() => deleteStudent(student.studentId)}
            >
            Delete
             </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No Students Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;