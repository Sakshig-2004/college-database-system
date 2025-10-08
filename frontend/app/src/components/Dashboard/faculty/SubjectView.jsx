import { useEffect, useState } from "react";
import axios from "axios";

function SubjectView() {
  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/subjects");
      setSubjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredSubjects = subjects.filter(
    (sub) =>
      sub.name.toLowerCase().includes(search.toLowerCase()) ||
      sub.code.toLowerCase().includes(search.toLowerCase()) ||
      sub.className.toLowerCase().includes(search.toLowerCase()) ||
      sub.semester.toLowerCase().includes(search.toLowerCase()) ||
      (
        sub.department?.name?.toLowerCase() ||
        sub.department?.toLowerCase() ||
        ""
      ).includes(search.toLowerCase())
  );

  const containerStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    fontFamily: "Poppins, sans-serif",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "1000px",
    background: "#fff",
    padding: "25px",
    borderRadius: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  };

  const buttonStyle = {
    borderRadius: "10px",
    padding: "10px 20px",
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h3
          style={{ textAlign: "center", marginBottom: "25px", color: "#333" }}
        >
          📖 View Subjects
        </h3>

        <div style={{ marginBottom: "25px", textAlign: "center" }}>
          <input
            type="text"
            className="form-control"
            style={{
              borderRadius: "10px",
              maxWidth: "500px",
              margin: "0 auto",
            }}
            placeholder="Search by Name / Code / Class / Semester / Department"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <br></br>
        <br></br>
        <br></br>

        {filteredSubjects.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-striped table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Subject Name</th>
                  <th>Code</th>
                  <th>Class (Branch)</th>
                  <th>Semester</th>
                  <th>Department</th>
                  <th>Faculty</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubjects.map((sub) => (
                  <tr key={sub._id}>
                    <td>{sub.name}</td>
                    <td>{sub.code}</td>
                    <td>{sub.className}</td>
                    <td>{sub.semester}</td>
                    <td>
                      {sub.department?.name ||
                        sub.department ||
                        "Not Available"}
                    </td>
                    <td>{sub.faculty?.name || "Not Assigned"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#777" }}>
            No subjects found.
          </p>
        )}
      </div>
    </div>
  );
}

export default SubjectView;
