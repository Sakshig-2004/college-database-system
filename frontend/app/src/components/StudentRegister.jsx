import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card, Form, Button, Table, Alert, Row, Col } from "react-bootstrap";

const StudentRegister = () => {
  const [studentList, setStudentList] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchStudents = async () => {
    try {
      const res = await axios.get("/api/users/students", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = res.data;

      if (Array.isArray(data)) {
        setStudentList(data);
      } else if (Array.isArray(data.students)) {
        setStudentList(data.students);
      } else {
        console.error("Unexpected student list format:", data);
        setStudentList([]);
      }
    } catch (err) {
      console.error("Error fetching students:", err);
      setError("Error fetching students");
      setStudentList([]);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    try {
      const res = await axios.post(
        "/api/users/create",
        { ...formData, role: "student" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message || "Student created successfully.");
      setFormData({ name: "", email: "", password: "" });
      fetchStudents();
    } catch (err) {
      setError(err.response?.data?.error || "Student creation failed");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Student deleted successfully.");
      fetchStudents();
    } catch (err) {
      console.error("Delete error:", err);
      setError("Failed to delete student.");
    }
  };

  return (
    <div className="container py-4">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="p-4 shadow">
            <h4 className="mb-3 text-center">🎓 Register New Student</h4>
            {message && <Alert variant="success">{message}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleCreate}>
              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter Name"
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter Email"
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter Password"
                />
              </Form.Group>
              <div className="d-flex justify-content-center">
                <Button variant="primary" type="submit" className="px-4">
                  Create Student
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>

      <Card className="p-3 mt-5 shadow">
        <h5 className="text-center mb-3">👥 Registered Students</h5>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(studentList) && studentList.length > 0 ? (
              studentList.map((student, idx) => (
                <tr key={student._id || idx}>
                  <td>{idx + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td className="text-center">
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(student._id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No students found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default StudentRegister;
