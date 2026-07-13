import React from 'react';

const StudentList = ({ students, onEdit, onDelete }) => {
  if (students.length === 0) {
    return (
      <div className="student-list">
        <h2>Student List</h2>
        <div style={{ 
          textAlign: 'center', 
          padding: '40px',
          color: '#666',
          background: '#f8f9fa',
          borderRadius: '8px'
        }}>
          <p style={{ fontSize: '18px' }}>No students added yet.</p>
          <p>Add your first student using the form above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="student-list">
      <h2>Student List ({students.length})</h2>
      <div className="student-grid">
        {students.map((student) => (
          <div key={student.id} className="student-card">
            <h3>{student.first_name} {student.last_name}</h3>
            <p><strong>Email:</strong> {student.email}</p>
            <p><strong>Phone:</strong> {student.phone}</p>
            <p><strong>Course:</strong> {student.course}</p>
            <p><strong>Enrolled:</strong> {new Date(student.enrollment_date).toLocaleDateString()}</p>
            <div className="student-actions">
              <button 
                className="btn-edit" 
                onClick={() => onEdit(student)}
              >
                Edit
              </button>
              <button 
                className="btn-delete" 
                onClick={() => onDelete(student.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;