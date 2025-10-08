import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";


function FacultyNoticeBoard() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetchFacultyNotices();
  }, []);

  const fetchFacultyNotices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notices/faculty");
      setNotices(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load faculty notices");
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

  const noticeCardStyle = {
    background: "#fafafa",
    borderRadius: "15px",
    padding: "15px",
    marginBottom: "20px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  };

  const noticeTitleStyle = {
    fontSize: "1.2rem",
    fontWeight: "600",
    color: "#333",
  };

  const noticeContentStyle = {
    fontSize: "1rem",
    color: "#555",
    margin: "10px 0",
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
          📢 Faculty Notices
        </h3>

        {notices.length === 0 ? (
          <p style={{ textAlign: "center", color: "#777" }}>
            No notices found.
          </p>
        ) : (
          notices.map((notice) => (
            <div key={notice._id} style={noticeCardStyle}>
              <div style={noticeTitleStyle}>{notice.title}</div>
              <div style={noticeContentStyle}>{notice.content}</div>
              <div style={dateStyle}>
                {new Date(notice.date).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default FacultyNoticeBoard;
