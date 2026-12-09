import api from './api';

// Maps backend response (uses 'name') to frontend shape (uses 'fullName')
const toFrontend = (student) => ({
  ...student,
  fullName: student.name,
});

// Maps frontend form data (uses 'fullName') to backend request shape (uses 'name')
const toBackend = (formData) => {
  const { fullName, ...rest } = formData;
  return { ...rest, name: fullName };
};

const studentService = {
  getAllStudents: () =>
    api.get('/api/students').then((res) => ({
      ...res,
      data: res.data.map(toFrontend),
    })),

  getStudentById: (id) =>
    api.get(`/api/students/${id}`).then((res) => ({
      ...res,
      data: toFrontend(res.data),
    })),

  createStudent: (formData) =>
    api.post('/api/students', toBackend(formData)).then((res) => ({
      ...res,
      data: toFrontend(res.data),
    })),

  updateStudent: (id, formData) =>
    api.put(`/api/students/${id}`, toBackend(formData)).then((res) => ({
      ...res,
      data: toFrontend(res.data),
    })),

  deleteStudent: (id) => api.delete(`/api/students/${id}`),

  getStats: () => api.get('/api/students/stats'),
};

export default studentService;
