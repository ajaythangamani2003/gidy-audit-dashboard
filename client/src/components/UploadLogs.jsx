import { useState } from "react";
import API from "../services/api";

function UploadLogs({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) {
        alert("Please select a CSV file");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);

    try {
        const res = await API.post("/logs/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
        });

        alert(`${res.data.message}\n${res.data.totalRecords} records uploaded.`);

        setFile(null);

        // Clear file input
        document.querySelector('input[type="file"]').value = "";

        if (onUploadSuccess) {
        onUploadSuccess();
        }
    } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Upload Failed");
    } finally {
        setLoading(false);
    }
    };

  return (
    <div className="card shadow-sm p-4 mb-4">
      <h5>📁 Upload Security Audit CSV</h5>

      <input
        type="file"
        accept=".csv"
        className="form-control form-control-lg mb-3"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button
        className="btn btn-success w-100 mt-2"
        onClick={handleUpload}
        disabled={loading}
        >
        <>
          {loading ? (
              <>
                  <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                  ></span>
                  Uploading...
              </>
          ) : (
              "⬆ Upload Logs"
          )}
      </>
        </button>
    </div>
  );
}

export default UploadLogs;