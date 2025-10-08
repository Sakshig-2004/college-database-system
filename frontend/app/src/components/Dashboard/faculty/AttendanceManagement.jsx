import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";


function AttendanceManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [attendanceData, setAttendanceData] = useState([]);
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  const fetchAttendance = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/attendance/${searchTerm}`
      );
      setAttendanceData(res.data);
    } catch (err) {
      toast.error("Error fetching attendance");
    }
  };

  const addAttendance = async () => {
    if (!searchTerm || !date || !status) return toast.error("Fill all fields");
    try {
      await axios.post("http://localhost:5000/api/attendance", {
        studentIdOrRollNo: searchTerm,
        date,
        status,
      });
      toast.success("Attendance Added");
      setDate("");
      setStatus("Present");
      fetchAttendance();
    } catch (err) {
      toast.error("Error adding attendance");
    }
  };

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    fontFamily: "Poppins, sans-serif",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "800px",
    background: "#fff",
    padding: "25px",
    borderRadius: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  };

  const buttonStyle = {
    borderRadius: "10px",
    padding: "10px 20px",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h3
          style={{ textAlign: "center", marginBottom: "25px", color: "#333" }}
        >
          🗓️ Attendance Management
        </h3>

        {/* Search Attendance */}
        <div className="mb-4">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control mb-3"
            placeholder="Enter Roll No or User ID"
            style={{ borderRadius: "10px" }}
          />
          <div style={{ textAlign: "center" }}>
            <button
              onClick={fetchAttendance}
              className="btn btn-primary"
              style={buttonStyle}
            >
              View Attendance
            </button>
          </div>
        </div>

        {/* Add Attendance */}
        <div className="mb-4">
          <div
            className="d-flex flex-wrap justify-content-between"
            style={{ gap: "10px" }}
          >
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-control flex-grow-1"
              style={{ borderRadius: "10px" }}
            />
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="form-select flex-grow-1"
              style={{ borderRadius: "10px" }}
            >
              <option>Present</option>
              <option>Absent</option>
            </select>
          </div>

          <div style={{ textAlign: "center", marginTop: "15px" }}>
            <button
              onClick={addAttendance}
              className="btn btn-success"
              style={buttonStyle}
            >
              Add Attendance
            </button>
          </div>
        </div>

        {/* Attendance Table */}
        {attendanceData.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((att, index) => (
                  <tr key={index}>
                    <td>{new Date(att.date).toLocaleDateString()}</td>
                    <td>{att.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#777" }}>
            No attendance records found.
          </p>
        )}
      </div>
    </div>
  );
}

export default AttendanceManagement;
