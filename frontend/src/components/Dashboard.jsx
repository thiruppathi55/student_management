import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import StudentForm from './StudentForm';
import StudentList from './StudentList';

const API_URL = 'http://localhost:8000/api';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await axios.get(`${API_URL}/students/`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setStudents(response.data);
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
        navigate('/login');
      }
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = async (studentData) => {
    try {
      const token = localStorage.getItem('access_token');
      await axios.post(`${API_URL}/students/`, studentData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success('Student added successfully!');
      fetchStudents();
    } catch (error) {
      toast.error('Failed to add student');
    }
  };

  const handleUpdateStudent = async (id, studentData) => {
    try {
      const token = localStorage.getItem('access_token');
      await axios.put(`${API_URL}/students/${id}/`, studentData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success('Student updated successfully!');
      setEditingStudent(null);
      fetchStudents();
    } catch (error) {
      toast.error('Failed to update student');
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;

    try {
      const token = localStorage.getItem('access_token');
      await axios.delete(`${API_URL}/students/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      toast.success('Student deleted successfully!');
      fetchStudents();
    } catch (error) {
      toast.error('Failed to delete student');
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.info('Logged out successfully');
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px', color: 'white' }}>
      <h2>Loading...</h2>
    </div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>📚 Student Management System</h1>
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </div>

      <StudentForm
        onAddStudent={handleAddStudent}
        onUpdateStudent={handleUpdateStudent}
        editingStudent={editingStudent}
        onCancelEdit={handleCancelEdit}
      />

      <StudentList
        students={students}
        onEdit={handleEdit}
        onDelete={handleDeleteStudent}
      />
    </div>
  );
};

export default Dashboard;