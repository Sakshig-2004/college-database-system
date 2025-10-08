import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function SubjectManagement() {
  const [subjects, setSubjects] = useState([]);
  const [faculties, setFaculties] = useState([]);
  const [form, setForm] = useState({
    name: "",
    code: "",
    department: "",
    className: "",
    semester: "",
    faculty: "",
  });
  const [editCode, setEditCode] = useState(null);

  useEffect(() => {
    fetchSubjects();
    fetchFaculties();
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/subjects");
      setSubjects(res.data);
    } catch (err) {
      toast.error("Error fetching subjects");
    }
  };

  const fetchFaculties = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/faculty");
      setFaculties(res.data);
    } catch (err) {
      toast.error("Error fetching faculties");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editCode) {
        await axios.put(`http://localhost:5000/api/subjects/${editCode}`, form);
        toast.success("Subject Updated");
      } else {
        await axios.post("http://localhost:5000/api/subjects", form);
        toast.success("Subject Added");
      }
      fetchSubjects();
      resetForm();
    } catch (err) {
      toast.error("Error while saving");
    }
  };

  const handleEdit = (subject) => {
    setForm({
      name: subject.name,
      code: subject.code,
      department: subject.department,
      className: subject.className,
      semester: subject.semester,
      faculty: subject.faculty?._id || "",
    });
    setEditCode(subject.code);
  };

  const handleDelete = async (code) => {
    if (window.confirm("Are you sure to delete this subject?")) {
      try {
        await axios.delete(`http://localhost:5000/api/subjects/${code}`);
        toast.success("Subject Deleted");
        fetchSubjects();
      } catch (err) {
        toast.error("Delete failed");
      }
    }
  };

  const resetForm = () => {
    setForm({
      name: "",
      code: "",
      department: "",
      className: "",
      semester: "",
      faculty: "",
    });
    setEditCode(null);
  };

  return (
    <div className="container my-4">
      <h3 className="text-center mb-4">📚 Subject Management</h3>

      {/* Responsive Centered Form */}
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Subject Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Code"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              required
              disabled={!!editCode}
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Department"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Class Name"
              value={form.className}
              onChange={(e) => setForm({ ...form, className: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Semester"
              value={form.semester}
              onChange={(e) => setForm({ ...form, semester: e.target.value })}
              required
            />
            <select
              className="form-select mb-3"
              value={form.faculty}
              onChange={(e) => setForm({ ...form, faculty: e.target.value })}
              required
            >
              <option value="">Select Faculty</option>
              {faculties.map((f) => (
                <option key={f._id} value={f._id}>
                  {f.name} ({f.email})
                </option>
              ))}
            </select>
            <div className="d-grid">
              <button type="submit" className="btn btn-primary">
                {editCode ? "Update Subject" : "Add Subject"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Subject List Table */}
      <div className="table-responsive mt-5">
        <table className="table table-bordered text-center">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Code</th>
              <th>Department</th>
              <th>Class</th>
              <th>Semester</th>
              <th>Faculty</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((sub) => (
              <tr key={sub._id}>
                <td>{sub.name}</td>
                <td>{sub.code}</td>
                <td>{sub.department}</td>
                <td>{sub.className}</td>
                <td>{sub.semester}</td>
                <td>{sub.faculty?.name || "N/A"}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => handleEdit(sub)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(sub.code)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SubjectManagement;
