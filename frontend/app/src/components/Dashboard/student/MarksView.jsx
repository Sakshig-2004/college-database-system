import { useState } from "react";
import axios from "axios";

function MarksView() {
  const [rollNo, setRollNo] = useState("");
  const [data, setData] = useState([]);

  const fetchMarks = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/marks/${rollNo}`);
      setData(res.data);
    } catch (err) {
      alert("Failed to fetch marks");
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg p-4 rounded-4">
            <h3 className="text-center mb-4 text-dark">
              {" "}
              {/* Changed here */}
              📝 Check Marks
            </h3>
            <div className="mb-3">
              <input
                type="text"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                placeholder="Enter Roll No/User ID"
                className="form-control rounded-pill"
              />
            </div>
            <div className="d-grid">
              <button
                onClick={fetchMarks}
                className="btn btn-primary rounded-pill"
              >
                Check Marks
              </button>
            </div>
          </div>

          {data.length > 0 && (
            <div className="card shadow-sm mt-4 p-3 rounded-4">
              <h5 className="mb-3 fw-semibold text-dark">📚 Marks Details:</h5>
              <ul className="list-group">
                {data.map((m, idx) => (
                  <li
                    key={idx}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    {m.subject}
                    <span className="badge bg-primary">
                      {m.marks} / {m.total}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MarksView;
