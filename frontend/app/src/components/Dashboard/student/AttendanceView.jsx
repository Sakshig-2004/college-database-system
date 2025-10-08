import { useState } from "react";
import axios from "axios";

function AttendanceView() {
  const [rollNo, setRollNo] = useState("");
  const [data, setData] = useState([]);

  const fetchAttendance = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/attendance/${rollNo}`
      );
      setData(res.data);
    } catch (err) {
      alert("Failed to fetch attendance");
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg p-4 rounded-4">
            <h3 className="text-center mb-4 text-dark">🎓 Check Attendance</h3>
            <div className="mb-3">
              <input
                type="text"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                placeholder="Enter Roll No/User ID"
                className="form-control rounded-pill"
              />
            </div>
            <div className="d-grid">
              <button
                onClick={fetchAttendance}
                className="btn btn-primary rounded-pill"
              >
                Check Attendance
              </button>
            </div>
          </div>

          {data.length > 0 && (
            <div className="card shadow-sm mt-4 p-3 rounded-4">
              <h5 className="mb-3 fw-semibold text-dark">
                📅 Attendance Records:
              </h5>
              <ul className="list-group">
                {data.map((d, idx) => (
                  <li
                    key={idx}
                    className={`list-group-item d-flex justify-content-between align-items-center ${
                      d.status === "Present"
                        ? "list-group-item-success"
                        : "list-group-item-danger"
                    }`}
                  >
                    {new Date(d.date).toLocaleDateString()}
                    <span className="badge bg-secondary">{d.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AttendanceView;
