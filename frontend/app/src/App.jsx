import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AdminDashboard from "./components/Dashboard/AdminDashboard";
import FacultyDashboard from "./components/Dashboard/FacultyDashboard";
import StudentDashboard from "./components/Dashboard/StudentDashboard";
import Login from "./components/auth/Login";
import { ToastContainer } from "react-toastify";
import StudentManagement from "./components/Dashboard/admin/StudentManagement";
import HomePage from "./pages/Home";

function App() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/faculty" element={<FacultyDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/admin/students" element={<StudentManagement />} />
      </Routes>
    </Router>
  );
}

export default App;
