import { useState } from 'react';
import axios from 'axios';

function SubjectsView() {
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSubjects = async () => {
    if (!department || !semester) return alert("Please fill in all fields");
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/subjects/department/${department.trim()}/semester/${semester.trim()}`
      );
      setData(res.data);
    } catch (err) {
      alert('Failed to fetch subjects');
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',  // Align to top instead of middle
    fontFamily: 'Poppins, sans-serif',
    padding: '0px'  // Add padding top
  };

  const cardStyle = {
    width: '100%',
    maxWidth: '500px',
    background: '#fff',
    padding: '25px',
    borderRadius: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    marginTop: '0px' // Move card a bit down from top
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 15px',
    borderRadius: '10px',
    border: '1px solid #ccc',
    marginBottom: '15px',
    fontSize: '1rem'
  };

  const buttonStyle = {
    padding: '10px 30px',
    fontSize: '1rem',
    borderRadius: '25px',
    border: 'none',
    backgroundColor: '#007bff',
    color: 'white',
    cursor: 'pointer',
    transition: 'background 0.3s'
  };

  const listItemStyle = {
    background: '#fff',
    borderRadius: '10px',
    padding: '15px',
    marginBottom: '15px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h3 style={{ fontSize: '1.8rem', textAlign: 'center', color: '#333', marginBottom: '20px' }}>
          📚 Check Subjects
        </h3>

        <input
          type="text"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          placeholder="Enter Department"
          style={inputStyle}
        />
        <input
          type="text"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          placeholder="Enter Semester"
          style={inputStyle}
        />

        <div style={{ textAlign: 'center' }}>
          <button onClick={fetchSubjects} style={buttonStyle}>
            {loading ? 'Loading...' : 'Check'}
          </button>
        </div>

        {data.length > 0 && (
          <div style={{ marginTop: '25px' }}>
            <h5 style={{ fontWeight: '600', color: '#333', marginBottom: '15px', textAlign: 'center' }}>
              Subjects List
            </h5>
            <ul style={{ padding: '0', listStyle: 'none' }}>
              {data.map((subject, idx) => (
                <li key={idx} style={listItemStyle}>
                  <strong style={{ fontSize: '1.1rem', color: '#333' }}>{subject.name}</strong> ({subject.code})<br />
                  <small>Faculty: {subject.faculty?.name || 'N/A'}</small>
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.length === 0 && (
          <p style={{ textAlign: 'center', color: '#777', marginTop: '20px' }}>No subjects found</p>
        )}
      </div>
    </div>
  );
}

export default SubjectsView;
