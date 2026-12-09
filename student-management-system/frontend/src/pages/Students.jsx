import { useState, useEffect } from 'react';
import { Search, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import StudentTable from '../components/StudentTable';
import StudentModal from '../components/StudentModal';
import ConfirmDialog from '../components/ConfirmDialog';
import studentService from '../services/studentService';
import '../styles/students.css';

function Students() {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 8;

  useEffect(() => {
    loadStudents();
  }, []);

  useEffect(() => {
    filterStudents();
  }, [students, searchQuery, selectedDepartment]);

  const loadStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await studentService.getAllStudents();
      setStudents(response.data);
    } catch (err) {
      setError('Failed to load students. Is the backend running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterStudents = () => {
    let filtered = [...students];
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.fullName.toLowerCase().includes(query) ||
          s.rollNumber.toLowerCase().includes(query) ||
          s.email.toLowerCase().includes(query) ||
          s.department.toLowerCase().includes(query)
      );
    }
    if (selectedDepartment !== 'ALL') {
      filtered = filtered.filter((s) => s.department === selectedDepartment);
    }
    setFilteredStudents(filtered);
    setCurrentPage(1);
  };

  const handleAddStudent = () => {
    setSelectedStudent(null);
    setIsModalOpen(true);
  };

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleDeleteStudent = (student) => {
    setStudentToDelete(student);
    setIsDeleteDialogOpen(true);
  };

  const handleSubmitStudent = async (formData) => {
    try {
      if (selectedStudent) {
        await studentService.updateStudent(selectedStudent.id, formData);
      } else {
        await studentService.createStudent(formData);
      }
      setIsModalOpen(false);
      setSelectedStudent(null);
      await loadStudents(); // re-fetch from DB — single source of truth
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Failed to save student. Please try again.';
      alert(msg);
    }
  };

  const confirmDelete = async () => {
    try {
      await studentService.deleteStudent(studentToDelete.id);
      setIsDeleteDialogOpen(false);
      setStudentToDelete(null);
      await loadStudents(); // re-fetch from DB
    } catch (err) {
      alert('Failed to delete student. Please try again.');
      console.error(err);
    }
  };

  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading-state"><p>Loading students...</p></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="loading-state">
          <p style={{ color: 'red' }}>{error}</p>
          <button className="btn-primary" onClick={loadStudents} style={{ marginTop: '1rem' }}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Management</h1>
          <p className="page-subtitle">
            Total Students: <span className="count-badge">{students.length}</span>
          </p>
        </div>
      </div>

      <div className="controls-bar">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search by name, roll number, email, or department..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="department-filter"
        >
          <option value="ALL">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="MECH">MECH</option>
        </select>

        <button className="btn-primary" onClick={handleAddStudent}>
          <Plus size={20} />
          Add Student
        </button>
      </div>

      <StudentTable
        students={filteredStudents}
        onEdit={handleEditStudent}
        onDelete={handleDeleteStudent}
        currentPage={currentPage}
        studentsPerPage={studentsPerPage}
      />

      {filteredStudents.length > studentsPerPage && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft size={20} /> Previous
          </button>
          <div className="pagination-info">
            Page {currentPage} of {totalPages}
          </div>
          <button
            className="pagination-btn"
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage === totalPages}
          >
            Next <ChevronRight size={20} />
          </button>
        </div>
      )}

      <StudentModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setSelectedStudent(null); }}
        student={selectedStudent}
        onSubmit={handleSubmitStudent}
      />

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="Delete Student"
        message={`Are you sure you want to delete ${studentToDelete?.fullName}? This action cannot be undone.`}
        onConfirm={confirmDelete}
        onCancel={() => { setIsDeleteDialogOpen(false); setStudentToDelete(null); }}
      />
    </div>
  );
}

export default Students;
