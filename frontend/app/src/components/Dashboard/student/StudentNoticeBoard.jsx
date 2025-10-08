import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function StudentNoticeBoard() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetchStudentNotices();
  }, []);

  const fetchStudentNotices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notices/student");
      setNotices(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load student notices");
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
    maxWidth: "600px",
    background: "#fff",
    padding: "25px",
    borderRadius: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  };

  const noticeItemStyle = {
    background: "#f8f9fa",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "15px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    wordWrap: "break-word",
  };

  const titleStyle = {
    fontSize: "1.4rem",
    fontWeight: "600",
    color: "#333",
    marginBottom: "10px",
  };

  const contentStyle = {
    fontSize: "1rem",
    color: "#555",
    marginBottom: "8px",
  };

  const dateStyle = {
    fontSize: "0.85rem",
    color: "#888",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h3
          style={{ textAlign: "center", marginBottom: "25px", color: "#333" }}
        >
          📢 Student Notices
        </h3>

        {notices.length === 0 ? (
          <p style={{ textAlign: "center", color: "#777" }}>
            No notices found.
          </p>
        ) : (
          <ul style={{ padding: "0", listStyle: "none" }}>
            {notices.map((notice) => (
              <li key={notice._id} style={noticeItemStyle}>
                <h5 style={titleStyle}>{notice.title}</h5>
                <p style={contentStyle}>{notice.content}</p>
                <small style={dateStyle}>
                  {new Date(notice.date).toLocaleString()}
                </small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default StudentNoticeBoard;
