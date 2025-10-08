import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';


function MarksUpload() {
  const [studentIdOrRollNo, setStudentIdOrRollNo] = useState('');
  const [subject, setSubject] = useState('');
  const [marks, setMarks] = useState('');
  const [semester, setSemester] = useState('');
  const [records, setRecords] = useState([]);

  const addMarks = async () => {
    if (!studentIdOrRollNo || !subject || !marks || !semester) {
      return toast.error('Please fill all fields');
    }
    try {
      await axios.post('http://localhost:5000/api/marks', {
        studentIdOrRollNo,
        subject,
        marks,
        semester
      });
      toast.success('Marks Added');
      setSubject('');
      setMarks('');
      setSemester('');
      fetchMarks();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error adding marks');
    }
  };

  const fetchMarks = async () => {
    if (!studentIdOrRollNo) return toast.error('Enter Student ID or Roll No');
    try {
      const res = await axios.get(`http://localhost:5000/api/marks/${studentIdOrRollNo}`);
      setRecords(res.data);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error fetching marks');
    }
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
    maxWidth: '800px',
    background: '#fff',
    padding: '25px',
    borderRadius: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  };

  const buttonStyle = {
    borderRadius: '10px',
    padding: '10px 20px'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h3 style={{ textAlign: 'center', marginBottom: '25px', color: '#333' }}>
          📝 Marks Upload
        </h3>

        {/* Search Student */}
        <div className="mb-4">
          <input
            className="form-control mb-3"
            placeholder="Student ID / Roll No"
            value={studentIdOrRollNo}
            onChange={e => setStudentIdOrRollNo(e.target.value)}
            style={{ borderRadius: '10px' }}
          />
          <div style={{ textAlign: 'center' }}>
            <button className="btn btn-primary" onClick={fetchMarks} style={buttonStyle}>Search</button>
          </div>
        </div>

        {/* Add Marks */}
        <div className="mb-4">
          <div className="d-flex flex-wrap justify-content-between" style={{ gap: '10px' }}>
            <input
              className="form-control flex-grow-1"
              placeholder="Subject"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              style={{ borderRadius: '10px' }}
            />
            <input
              className="form-control flex-grow-1"
              placeholder="Marks"
              value={marks}
              onChange={e => setMarks(e.target.value)}
              style={{ borderRadius: '10px' }}
            />
            <input
              className="form-control flex-grow-1"
              placeholder="Semester"
              value={semester}
              onChange={e => setSemester(e.target.value)}
              style={{ borderRadius: '10px' }}
            />
          </div>
          <div style={{ textAlign: 'center', marginTop: '15px' }}>
            <button className="btn btn-success" onClick={addMarks} style={buttonStyle}>Add Marks</button>
          </div>
        </div>

        {/* Marks Table */}
        <h5 style={{ textAlign: 'center', marginBottom: '15px', fontWeight: 'bold' }}>Marks Records</h5>
        {records.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#777' }}>No records found</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Subject</th>
                  <th>Marks</th>
                  <th>Semester</th>
                </tr>
              </thead>
              <tbody>
                {records.map((rec, idx) => (
                  <tr key={idx}>
                    <td>{rec.subject}</td>
                    <td>{rec.marks}</td>
                    <td>{rec.semester}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default MarksUpload;
