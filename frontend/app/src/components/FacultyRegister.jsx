import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Form, Button, Table, Alert, Row, Col } from "react-bootstrap";

const FacultyRegister = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchFaculty = async () => {
    try {
      const res = await axios.get("/api/users/faculty", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFacultyList(res.data);
    } catch (err) {
      setError("Error fetching faculty");
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const res = await axios.post(
        "/api/users/create",
        { ...formData, role: "faculty" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(res.data.message || "Faculty created successfully");
      setFormData({ name: "", email: "", password: "" });
      fetchFaculty();
    } catch (err) {
      setError(err.response?.data?.error || "Creation failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this faculty?"))
      return;

    try {
      await axios.delete(`/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Faculty deleted successfully");
      fetchFaculty();
    } catch (err) {
      setError("Failed to delete faculty");
    }
  };

  return (
    <div className="container py-4">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="p-4 shadow">
            <h4 className="mb-3 text-center">🎓 Register New Faculty</h4>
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
                  Create Faculty
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>

      <Card className="p-3 mt-5 shadow">
        <h5 className="text-center mb-3">👥 Registered Faculty</h5>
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
            {facultyList.map((fac, idx) => (
              <tr key={fac._id}>
                <td>{idx + 1}</td>
                <td>{fac.name}</td>
                <td>{fac.email}</td>
                <td className="text-center">
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(fac._id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </div>
  );
};

export default FacultyRegister;
