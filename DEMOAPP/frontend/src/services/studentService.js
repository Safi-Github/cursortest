import api from './authService';

export const getStudents = async () => {
  try {
    const response = await api.get('/students');
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch students');
  }
};

export const getStudentById = async (id) => {
  try {
    const response = await api.get(`/students/${id}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch student');
  }
};

export const getStudentByStudentId = async (studentId) => {
  try {
    const response = await api.get(`/students/studentId/${studentId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch student');
  }
};

export const createStudent = async (studentData) => {
  try {
    const response = await api.post('/students', studentData);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to create student');
  }
};

export const updateStudent = async (id, studentData) => {
  try {
    const response = await api.put(`/students/${id}`, studentData);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to update student');
  }
};

export const deleteStudent = async (id) => {
  try {
    const response = await api.delete(`/students/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to delete student');
  }
};

export const getStudentQrUrl = async (id) => {
  try {
    const response = await api.get(`/students/${id}/qr-url`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get QR URL');
  }
}; 