import { Edit, Trash2 } from 'lucide-react';
import '../styles/students.css';

function StudentTable({ students, onEdit, onDelete, currentPage, studentsPerPage }) {
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = students.slice(indexOfFirstStudent, indexOfLastStudent);

  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students found</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Roll Number</th>
            <th>Student Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {currentStudents.map((student, index) => (
            <tr key={student.id}>
              <td>{indexOfFirstStudent + index + 1}</td>
              <td>{student.rollNumber}</td>
              <td>{student.fullName}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>
                <span className="department-badge">{student.department}</span>
              </td>
              <td>{student.year}</td>
              <td>
                <div className="action-buttons">
                  <button
                    className="btn-icon btn-edit"
                    onClick={() => onEdit(student)}
                    title="Edit Student"
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    className="btn-icon btn-delete"
                    onClick={() => onDelete(student)}
                    title="Delete Student"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
