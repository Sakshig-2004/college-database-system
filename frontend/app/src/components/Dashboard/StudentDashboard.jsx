import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StudentNoticeBoard from "./student/StudentNoticeBoard";
import AttendanceView from "./student/AttendanceView";
import MarksView from "./student/MarksView";
import SubjectsView from "./student/SubjectsView";
import {
  Menu,
  CalendarCheck2,
  FileText,
  BookOpen,
  Megaphone,
} from "lucide-react";

function StudentDashboard() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "student") {
      navigate("/login");
    }

    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    window.addEventListener("resize", handleResize);
    if (window.innerWidth < 768) setSidebarOpen(false);

    return () => window.removeEventListener("resize", handleResize);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const renderContent = () => {
    switch (activePage) {
      case "attendance":
        return <AttendanceView />;
      case "marks":
        return <MarksView />;
      case "subjects":
        return <SubjectsView />;
      case "notice":
        return <StudentNoticeBoard />;
      default:
        return <h4 style={styles.welcomeText}>Welcome to Student Dashboard</h4>;
    }
  };

  return (
    <div style={styles.dashboardContainer}>
      {/* Sidebar */}
      <div
        style={{
          ...styles.sidebar,
          ...(sidebarOpen ? {} : styles.sidebarCollapsed),
        }}
      >
        <h5
          style={{
            ...styles.sidebarTitle,
            display: sidebarOpen ? "block" : "none",
          }}
        >
          Student
        </h5>
        <ul style={styles.navList}>
          <li>
            <button
              style={styles.navButton}
              onClick={() => setActivePage("attendance")}
            >
              <CalendarCheck2 size={20} /> {sidebarOpen && "View Attendance"}
            </button>
          </li>
          <li>
            <button
              style={styles.navButton}
              onClick={() => setActivePage("marks")}
            >
              <FileText size={20} /> {sidebarOpen && "View Marks"}
            </button>
          </li>
          <li>
            <button
              style={styles.navButton}
              onClick={() => setActivePage("subjects")}
            >
              <BookOpen size={20} /> {sidebarOpen && "View Subjects"}
            </button>
          </li>
          <li>
            <button
              style={styles.navButton}
              onClick={() => setActivePage("notice")}
            >
              <Megaphone size={20} /> {sidebarOpen && "Notice Board"}
            </button>
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.navbar}>
          <button style={styles.menuButton} onClick={toggleSidebar}>
            <Menu size={22} />
          </button>
          <h5 style={styles.navbarTitle}>Student Dashboard</h5>
          <button style={styles.logoutButton} onClick={handleLogout}>
            Logout
          </button>
        </div>

        <div style={styles.contentArea}>
          <div style={styles.contentCard}>{renderContent()}</div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;

// Internal Inline CSS Styles
const styles = {
  dashboardContainer: {
    display: "flex",
    minHeight: "100vh",
    overflow: "hidden",
    background: "#f4f6f9",
    fontFamily: "Poppins, sans-serif",
  },
  sidebar: {
    width: "220px",
    background: "linear-gradient(180deg, #0f2027, #203a43, #2c5364)",
    color: "#fff",
    padding: "20px 15px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "4px 0 15px rgba(0,0,0,0.2)",
    transition: "width 0.3s ease",
  },
  sidebarCollapsed: {
    width: "70px",
    textAlign: "center",
    alignItems: "center",
  },
  sidebarTitle: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#00d2ff",
    textShadow: "0 0 10px rgba(0,210,255,0.7)",
  },
  navList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  navButton: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.07)",
    border: "none",
    color: "#f0f4f7",
    textAlign: "left",
    padding: "10px 12px",
    fontSize: "0.95rem",
    borderRadius: "10px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    whiteSpace: "nowrap",
    transition: "all 0.3s ease",
  },
  mainContent: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  navbar: {
    background: "#fff",
    padding: "15px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid rgba(0,0,0,0.1)",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  menuButton: {
    background: "transparent",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
  navbarTitle: {
    margin: 0,
    fontSize: "1.5rem",
    fontWeight: "600",
    color: "#2c3e50",
  },
  logoutButton: {
    background: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.95rem",
    boxShadow: "0 4px 10px rgba(220,53,69,0.5)",
    transition: "transform 0.3s ease",
  },
  contentArea: {
    flexGrow: 1,
    padding: "20px",
    overflowY: "auto",
  },
  contentCard: {
    background: "#fff",
    padding: "25px",
    borderRadius: "20px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    minHeight: "calc(100vh - 120px)",
  },
  welcomeText: {
    textAlign: "center",
    fontSize: "1.6rem",
    color: "#2c3e50",
    marginTop: "50px",
  },
};
