import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function NoticeBoardManagement() {
  const [notices, setNotices] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [target, setTarget] = useState("all");
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState("");

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notices");
      setNotices(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/notices/${editId}`, {
          title,
          content,
          target,
        });
        toast.success("Notice Updated");
      } else {
        await axios.post("http://localhost:5000/api/notices", {
          title,
          content,
          target,
        });
        toast.success("Notice Added");
      }
      resetForm();
      fetchNotices();
    } catch {
      toast.error("Operation Failed");
    }
  };

  const handleEdit = (notice) => {
    setTitle(notice.title);
    setContent(notice.content);
    setTarget(notice.target);
    setIsEdit(true);
    setEditId(notice._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`http://localhost:5000/api/notices/${id}`);
      toast.success("Notice Deleted");
      fetchNotices();
    }
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setTarget("all");
    setIsEdit(false);
    setEditId("");
  };

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">📢 Notice Board Management</h3>

      {/* Centered Add Notice Form */}
      <div className="d-flex justify-content-center">
        <form
          onSubmit={handleSubmit}
          className="card shadow-sm p-4 mb-4"
          style={{ width: "100%", maxWidth: "700px" }}
        >
          <h5 className="text-center mb-3">
            {isEdit ? "✏️ Update Notice" : "➕ Add Notice"}
          </h5>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Notice Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            className="form-control mb-3"
            rows="3"
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>

          <select
            className="form-select mb-3"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          >
            <option value="all">All</option>
            <option value="student">Students Only</option>
            <option value="faculty">Faculty Only</option>
          </select>

          <div className="d-flex justify-content-center gap-2">
            <button type="submit" className="btn btn-primary">
              {isEdit ? "Update Notice" : "Add Notice"}
            </button>
            {isEdit && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Notices Table */}
      <div className="table-responsive">
        <table className="table table-bordered text-center">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>Content</th>
              <th>Target</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {notices.map((notice) => (
              <tr key={notice._id}>
                <td>{notice.title}</td>
                <td>{notice.content}</td>
                <td>{notice.target}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEdit(notice)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(notice._id)}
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

export default NoticeBoardManagement;
