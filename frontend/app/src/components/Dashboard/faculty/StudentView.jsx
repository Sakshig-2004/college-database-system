import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';


function StudentView() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/students');
      setStudents(res.data);
      setFilteredStudents(res.data);
    } catch (err) {
      toast.error('Failed to fetch students');
    }
  };

  const handleSearch = () => {
    const term = search.trim().toLowerCase();
    if (!term) {
      setFilteredStudents(students);
      return;
    }

    const results = students.filter(
      (stu) =>
        stu.rollNo.toLowerCase().includes(term) ||
        stu._id.toLowerCase().includes(term)
    );
    setFilteredStudents(results);
  };

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    fontFamily: 'Poppins, sans-serif'
  };

  const cardStyle = {
    width: '100%',
    maxWidth: '1000px',
    background: '#fff',
    padding: '25px',
    borderRadius: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h3 style={{ textAlign: 'center', marginBottom: '25px',color: '#333' }}>
          🧑‍🎓 Student List
        </h3>

        <div className="mb-4">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-control mb-3"
            placeholder="Search by Roll No or User ID"
            style={{ borderRadius: '10px' }}
          />
          <div style={{ textAlign: 'center' }}>
            <button
              className="btn btn-primary"
              style={{ borderRadius: '10px', padding: '10px 30px' }}
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
        </div>


        <br></br>
        <br></br>
        <br></br>
        <br></br>

        {filteredStudents.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Email</th>
                  <th>User ID</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((stu) => (
                  <tr key={stu._id}>
                    <td>{stu.rollNo}</td>
                    <td>{stu.name}</td>
                    <td>{stu.department}</td>
                    <td>{stu.semester}</td>
                    <td>{stu.email}</td>
                    <td>{stu._id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: '#777' }}>No students found.</p>
        )}
      </div>
    </div>
  );
}

export default StudentView;
