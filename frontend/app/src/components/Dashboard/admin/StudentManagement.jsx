import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Pencil, Trash2 } from 'lucide-react';

function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    department: '',
    semester: '',
    email: ''
  });
  const [editingRoll, setEditingRoll] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/students');
      setStudents(res.data);
    } catch {
      toast.error('Error fetching students');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingRoll) {
        await axios.put(`http://localhost:5000/api/students/${editingRoll}`, formData);
        toast.success('Student Updated');
      } else {
        await axios.post('http://localhost:5000/api/students', formData);
        toast.success('Student Added');
      }
      setFormData({ name: '', rollNo: '', department: '', semester: '', email: '' });
      setEditingRoll(null);
      fetchStudents();
    } catch {
      toast.error('Error saving student');
    }
  };

  const handleEdit = (student) => {
    setFormData(student);
    setEditingRoll(student.rollNo);
  };

  const handleDelete = async (rollNo) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`http://localhost:5000/api/students/${rollNo}`);
        toast.success('Student Deleted');
        fetchStudents();
      } catch {
        toast.error('Error deleting student');
      }
    }
  };

  return (
    <div className="container py-4">
      <h3 className="text-center mb-4">🎓 Student Management</h3>

      {/* Centered Form */}
      <div className="d-flex justify-content-center align-items-center mb-5">
        <form onSubmit={handleSubmit} className="card shadow-sm p-4" style={{ width: '100%', maxWidth: '600px' }}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Roll No"
              name="rollNo"
              value={formData.rollNo}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Semester"
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mt-3 d-flex justify-content-center gap-2">
            <button type="submit" className="btn btn-primary">
              {editingRoll ? 'Update' : 'Add'} Student
            </button>
            {editingRoll && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setFormData({ name: '', rollNo: '', department: '', semester: '', email: '' });
                  setEditingRoll(null);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Students Table */}
      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Roll No</th>
              <th>Department</th>
              <th>Semester</th>
              <th>Email</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4 text-muted">
                  No students found.
                </td>
              </tr>
            ) : (
              students.map((stu) => (
                <tr key={stu._id}>
                  <td>{stu.name}</td>
                  <td>{stu.rollNo}</td>
                  <td>{stu.department}</td>
                  <td>{stu.semester}</td>
                  <td>{stu.email}</td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(stu)}>
                      <Pencil size={18} /> Edit
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(stu.rollNo)}>
                      <Trash2 size={18} /> Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentManagement;
