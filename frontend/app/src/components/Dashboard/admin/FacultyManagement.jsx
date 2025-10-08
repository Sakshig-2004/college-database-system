import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";


function FacultyManagement() {
  const [faculties, setFaculties] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    branch: "",
    password: "",
  });
  const [isEdit, setIsEdit] = useState(false);
  const [editEmail, setEditEmail] = useState("");

  useEffect(() => {
    fetchFaculties();
  }, []);

  const fetchFaculties = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/faculty");
      setFaculties(res.data);
    } catch (err) {
      toast.error("Failed to fetch faculties");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/faculty/${editEmail}`, form);
        toast.success("Faculty Updated Successfully");
      } else {
        await axios.post("http://localhost:5000/api/faculty", form);
        toast.success("Faculty Added Successfully");
      }
      setForm({ name: "", email: "", branch: "", password: "" });
      setIsEdit(false);
      setEditEmail("");
      fetchFaculties();
    } catch (err) {
      toast.error(err.response?.data?.error || "Operation Failed");
    }
  };

  const handleEdit = (faculty) => {
    setForm({
      name: faculty.name,
      email: faculty.email,
      branch: faculty.branch,
      password: faculty.password,
    });
    setIsEdit(true);
    setEditEmail(faculty.email);
  };

  const handleDelete = async (email) => {
    if (!window.confirm("Are you sure you want to delete this faculty?"))
      return;
    try {
      await axios.delete(`http://localhost:5000/api/faculty/${email}`);
      toast.success("Faculty Deleted Successfully");
      fetchFaculties();
    } catch (err) {
      toast.error("Delete Failed");
    }
  };

  return (
    <div className="container py-4">
      <h3 className="text-center mb-4">👩‍🏫 Faculty Management</h3>

      {/* Centered Add Faculty Form */}
      <div className="d-flex justify-content-center mb-5">
        <form
          onSubmit={handleSubmit}
          className="card shadow-sm p-4 w-100"
          style={{ maxWidth: "600px" }}
        >
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Branch Code"
              value={form.branch}
              onChange={(e) => setForm({ ...form, branch: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
              disabled={isEdit}
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <div className="mt-3 d-flex justify-content-center gap-2">
            <button className="btn btn-primary px-4" type="submit">
              {isEdit ? "Update Faculty" : "Add Faculty"}
            </button>
            {isEdit && (
              <button
                type="button"
                className="btn btn-secondary px-4"
                onClick={() => {
                  setForm({ name: "", email: "", branch: "", password: "" });
                  setIsEdit(false);
                  setEditEmail("");
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Faculty List Table */}
      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Branch</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculties.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-4 text-muted">
                  No faculties found.
                </td>
              </tr>
            ) : (
              faculties.map((f, idx) => (
                <tr key={idx}>
                  <td>{f.name}</td>
                  <td>{f.email}</td>
                  <td>{f.branch}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() => handleEdit(f)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(f.email)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FacultyManagement;
