import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Row, Col, Card, Button, Form } from "react-bootstrap";

function BranchManagement() {
  const [branches, setBranches] = useState([]);
  const [branchName, setBranchName] = useState("");
  const [branchCode, setBranchCode] = useState("");
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [year, setYear] = useState("");
  const [semesters, setSemesters] = useState("");
  const [editClassIndex, setEditClassIndex] = useState(null);
  const [editYear, setEditYear] = useState("");
  const [editSemesters, setEditSemesters] = useState("");

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/branches");
      setBranches(res.data);
    } catch {
      toast.error("Error fetching branches");
    }
  };

  const addBranch = async () => {
    if (!branchName || !branchCode)
      return toast.error("Enter Branch Name & Unique Code");
    try {
      await axios.post("http://localhost:5000/api/branches", {
        name: branchName,
        code: branchCode.toUpperCase(),
      });
      toast.success("Branch Added");
      setBranchName("");
      setBranchCode("");
      fetchBranches();
    } catch (err) {
      toast.error(err.response?.data?.error || "Error adding branch");
    }
  };

  const deleteBranch = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/branches/${id}`);
      toast.success("Branch Deleted");
      fetchBranches();
    } catch {
      toast.error("Error deleting branch");
    }
  };

  const addClass = async () => {
    if (!selectedBranch || !year || !semesters)
      return toast.error("Fill all fields");
    try {
      await axios.post(
        `http://localhost:5000/api/branches/${selectedBranch._id}/class`,
        {
          year,
          semesters: semesters.split(",").map((s) => s.trim()),
        }
      );
      toast.success("Class Added");
      setYear("");
      setSemesters("");
      fetchBranches();
    } catch {
      toast.error("Error adding class");
    }
  };

  const deleteClass = async (branchId, index) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/branches/${branchId}/class/${index}`
      );
      toast.success("Class Deleted");
      fetchBranches();
    } catch {
      toast.error("Error deleting class");
    }
  };

  const startEditClass = (cls, index) => {
    setEditClassIndex(index);
    setEditYear(cls.year);
    setEditSemesters(cls.semesters.join(", "));
  };

  const saveEditClass = async (branchId) => {
    if (!editYear || !editSemesters) return toast.error("Fill all fields");
    try {
      await axios.put(
        `http://localhost:5000/api/branches/${branchId}/class/${editClassIndex}`,
        {
          year: editYear,
          semesters: editSemesters.split(",").map((s) => s.trim()),
        }
      );
      toast.success("Class Updated");
      setEditClassIndex(null);
      setEditYear("");
      setEditSemesters("");
      fetchBranches();
    } catch {
      toast.error("Error updating class");
    }
  };

  return (
    <div className="container py-4">
      <h3 className="text-center mb-4">🏫 Branch Management</h3>

      {/* Add Branch Form */}
      <Card className="p-4 mb-4 shadow">
        <Form>
          <tr>
            <Row className="justify-content-center mb-3">
              <th>
                <Col xs={12} md={15} className="mb-3">
                  <Form.Control
                    value={branchName}
                    onChange={(e) => setBranchName(e.target.value)}
                    placeholder="Branch Name"
                  />
                </Col>
              </th>
              <th>
                <Col xs={12} md={15} className="mb-3">
                  <Form.Control
                    value={branchCode}
                    onChange={(e) => setBranchCode(e.target.value)}
                    placeholder="Branch Code (Unique)"
                  />
                </Col>
              </th>
            </Row>
          </tr>
          <Row className="justify-content-center">
            <Col xs={12} md={3} className="d-grid">
              <Button variant="primary" onClick={addBranch}>
                Add Branch
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>

      {/* Branch List */}
      {branches.map((branch) => (
        <Card key={branch._id} className="mb-3 shadow">
          <Card.Body>
            <Row className="align-items-center">
              <Col>
                <h5>
                  {branch.name} ({branch.code})
                </h5>
              </Col>
              <Col md="auto">
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteBranch(branch._id)}
                >
                  Delete
                </Button>
              </Col>
            </Row>

            <div className="mt-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  setSelectedBranch(
                    selectedBranch?._id === branch._id ? null : branch
                  )
                }
              >
                {selectedBranch?._id === branch._id
                  ? "Hide Classes"
                  : "Manage Classes"}
              </Button>
            </div>

            {selectedBranch?._id === branch._id && (
              <div className="mt-3">
                <Row className="align-items-center mb-3">
                  <Col md={4} className="mb-2">
                    <Form.Control
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="Year e.g. First Year"
                    />
                  </Col>
                  <Col md={5} className="mb-2">
                    <Form.Control
                      value={semesters}
                      onChange={(e) => setSemesters(e.target.value)}
                      placeholder="Semesters (comma separated)"
                    />
                  </Col>
                  <Col md={3} className="d-grid mb-2">
                    <Button variant="success" onClick={addClass}>
                      Add Class
                    </Button>
                  </Col>
                </Row>

                {branch.classes.map((cls, index) => (
                  <Card key={index} className="mb-2">
                    <Card.Body>
                      {editClassIndex === index ? (
                        <Row className="align-items-center">
                          <Col md={4} className="mb-2">
                            <Form.Control
                              value={editYear}
                              onChange={(e) => setEditYear(e.target.value)}
                              placeholder="Year"
                            />
                          </Col>
                          <Col md={5} className="mb-2">
                            <Form.Control
                              value={editSemesters}
                              onChange={(e) => setEditSemesters(e.target.value)}
                              placeholder="Semesters (comma separated)"
                            />
                          </Col>
                          <Col md={3} className="d-grid mb-2">
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => saveEditClass(branch._id)}
                            >
                              Save
                            </Button>
                            <Button
                              variant="secondary"
                              size="sm"
                              className="mt-2"
                              onClick={() => setEditClassIndex(null)}
                            >
                              Cancel
                            </Button>
                          </Col>
                        </Row>
                      ) : (
                        <Row className="align-items-center">
                          <Col>
                            <strong>{cls.year}:</strong>{" "}
                            {cls.semesters.join(", ")}
                          </Col>
                          <Col md="auto">
                            <Button
                              variant="warning"
                              size="sm"
                              onClick={() => startEditClass(cls, index)}
                              className="me-2"
                            >
                              Edit
                            </Button>
                            <Button
                              variant="danger"
                              size="sm"
                              onClick={() => deleteClass(branch._id, index)}
                            >
                              Delete
                            </Button>
                          </Col>
                        </Row>
                      )}
                    </Card.Body>
                  </Card>
                ))}
              </div>
            )}
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}

export default BranchManagement;
