import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StudentManagement from "./admin/StudentManagement";
import FacultyManagement from "./admin/FacultyManagement";
import NoticeBoardManagement from "./admin/NoticeBoardManagement";
import SubjectManagement from "./admin/SubjectManagement";
import BranchManagement from "./admin/BranchManagement";
import FacultyRegister from "../FacultyRegister";
import StudentRegister from "../StudentRegister";
import {
  BsPeopleFill,
  BsPersonWorkspace,
  BsBuilding,
  BsClipboardData,
  BsBookHalf,
  BsBoxArrowRight,
  BsList,
} from "react-icons/bs";

function AdminDashboard() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      navigate("/login");
    }

    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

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
      case "student-management":
        return <StudentManagement />;
      case "student-register":
        return <StudentRegister />;
      case "faculty-management":
        return <FacultyManagement />;
      case "faculty-register":
        return <FacultyRegister />;
      case "branch":
        return <BranchManagement />;
      case "notice":
        return <NoticeBoardManagement />;
      case "subject":
        return <SubjectManagement />;
      default:
        return (
          <h4 style={styles.welcomeText(windowWidth)}>
            Welcome to Admin Dashboard
          </h4>
        );
    }
  };

  const navItems = [
    {
      key: "student-management",
      label: "Student Management",
      icon: <BsPeopleFill style={styles.icon} />,
    },
    {
      key: "student-register",
      label: "Register Student",
      icon: <BsPeopleFill style={styles.icon} />,
    },
    {
      key: "faculty-management",
      label: "Faculty Management",
      icon: <BsPersonWorkspace style={styles.icon} />,
    },
    {
      key: "faculty-register",
      label: "Register Faculty",
      icon: <BsPersonWorkspace style={styles.icon} />,
    },
    {
      key: "branch",
      label: "Branch Management",
      icon: <BsBuilding style={styles.icon} />,
    },
    {
      key: "notice",
      label: "Notice Board",
      icon: <BsClipboardData style={styles.icon} />,
    },
    {
      key: "subject",
      label: "Subject Department",
      icon: <BsBookHalf style={styles.icon} />,
    },
  ];

  return (
    <div style={styles.dashboardContainer}>
      {/* Sidebar */}
      <div
        style={{
          ...styles.sidebar(windowWidth, sidebarOpen),
        }}
      >
        <h4
          style={{
            ...styles.sidebarTitle,
            display: sidebarOpen ? "block" : "none",
          }}
        >
          Admin
        </h4>
        <ul style={styles.navList}>
          {navItems.map((item) => (
            <li key={item.key}>
              <button
                style={{
                  ...styles.navButton,
                  ...(activePage === item.key ? styles.navButtonActive : {}),
                }}
                onClick={() => setActivePage(item.key)}
              >
                {item.icon}
                {sidebarOpen && (
                  <span style={{ color: "#fff" }}>{item.label}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.navbar(windowWidth)}>
          <button style={styles.menuButton} onClick={toggleSidebar}>
            <BsList />
          </button>
          <h5 style={styles.navbarTitle}>Admin Dashboard</h5>
          <button style={styles.logoutButton} onClick={handleLogout}>
            <BsBoxArrowRight style={styles.icon} /> Logout
          </button>
        </div>
        <div style={styles.contentContainer}>{renderContent()}</div>
      </div>
    </div>
  );
}

export default AdminDashboard;

// ------------------ STYLES -------------------
const styles = {
  dashboardContainer: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Poppins, sans-serif",
    background: "linear-gradient(135deg, #e0eafc, #cfdef3)",
    overflow: "hidden",
  },
  sidebar: (width, open) => ({
    width: open ? (width > 768 ? "250px" : "220px") : "60px",
    minWidth: open ? (width > 768 ? "250px" : "220px") : "60px",
    background: "linear-gradient(180deg, #0f2027, #203a43, #2c5364)",
    padding: "20px 10px",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    boxShadow: "8px 0 20px rgba(0,0,0,0.4)",
    transition: "width 0.3s ease",
    overflow: "hidden",
  }),
  sidebarTitle: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "1.6rem",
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
    color: "#ffffff",
    textAlign: "left",
    padding: "10px",
    fontSize: "0.9rem",
    borderRadius: "10px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    transition: "all 0.3s ease",
  },
  navButtonActive: {
    background: "linear-gradient(90deg, #0d6efd, #5c7cfa)",
    color: "#fff",
    boxShadow: "0 6px 15px rgba(13,110,253,0.5)",
    transform: "translateX(5px)",
  },
  icon: {
    fontSize: "1.2rem",
  },
  mainContent: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  navbar: (width) => ({
    background: "rgba(255,255,255,0.9)",
    padding: width < 600 ? "10px 15px" : "15px 25px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid rgba(0,0,0,0.1)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  }),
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
    fontSize: "1.4rem",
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
  },
  contentContainer: {
    flexGrow: 1,
    padding: "20px",
    overflowY: "auto",
    backdropFilter: "blur(10px)",
    margin: "20px",
    borderRadius: "20px",
    background: "rgba(255,255,255,0.5)",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
  },
  welcomeText: (width) => ({
    textAlign: "center",
    fontSize: width < 600 ? "1.3rem" : "1.6rem",
    color: "#2c3e50",
    marginTop: "50px",
  }),
};
