import { useEffect, useState } from "react";
import API from "../services/api";
import LogTable from "../components/LogTable";
import UploadLogs from "../components/UploadLogs";
import LogsChart from "../components/LogsChart";
import {
    FaDatabase,
    FaShieldAlt,
    FaExclamationTriangle,
    FaFire,
    FaSkullCrossbones
} from "react-icons/fa";

function Dashboard() {
  const [logs, setLogs] = useState([]);
  const [summary, setSummary] = useState({});

  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("");
  const [sort, setSort] = useState("desc");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchLogs = async () => {
    setLoading(true);

    try {
      const res = await API.get(
        `/logs?page=${page}&limit=10&search=${search}&severity=${severity}&sort=${sort}`
      );

      setLogs(res.data.logs);
      setTotalPages(res.data.totalPages);
      setError("");
    } catch (err) {
      setError("Failed to load logs.");
    } finally {
      setLoading(false);
    }
  };

  const fetchSummary = async () => {
    try {
      const res = await API.get("/logs/summary");
      setSummary(res.data);
    } catch(err){
        setError("Failed to load dashboard summary.");
    }
  };

  useEffect(() => {
    fetchLogs();
    fetchSummary();
  }, [search, severity, sort, page]);

  return (
    <div className="container-fluid py-4 px-5">

      {/* Navbar */}

      <nav className="navbar navbar-dark bg-dark rounded shadow mb-4">
        <div className="container-fluid">
          <div>
            <h3 className="navbar-brand mb-1">
              🔒 Security Audit Logs Dashboard
            </h3>

            <p>
              Monitor • Search • Analyze Security Events
            </p>
          </div>
        </div>
      </nav>

      {error && (
        <div className="alert alert-danger mt-3">
          {error}
        </div>
      )}

      {/* Summary Cards */}

      <div className="row g-3 mb-4">

        <div className="col-lg col-md-6">
          <div className="card summary-card total-card text-white">
            <div className="card-body text-center">
              <FaDatabase size={32} className="mb-2" />
              <h5>Total Logs</h5>
              <h1>{summary.total || 0}</h1>
            </div>
          </div>
        </div>

        <div className="col-lg col-md-6">
          <div className="card summary-card low-card text-white">
            <div className="card-body text-center">
              <FaShieldAlt size={32} className="mb-2" />
              <h5>LOW</h5>
              <h1>{summary.low || 0}</h1>
            </div>
          </div>
        </div>

        <div className="col-lg col-md-6">
          <div className="card summary-card medium-card text-white">
            <div className="card-body text-center">
              <FaExclamationTriangle size={32} className="mb-2" />
              <h5>MEDIUM</h5>
              <h1>{summary.medium || 0}</h1>
            </div>
          </div>
        </div>

        <div className="col-lg col-md-6">
          <div className="card summary-card high-card text-white">
            <div className="card-body text-center">
              <FaFire size={32} className="mb-2" />
              <h5>HIGH</h5>
              <h1>{summary.high || 0}</h1>
            </div>
          </div>
        </div>

        <div className="col-lg col-md-6">
          <div className="card summary-card critical-card text-white">
            <div className="card-body text-center">
              <FaSkullCrossbones size={32} className="mb-2" />
              <h5>CRITICAL</h5>
              <h1>{summary.critical || 0}</h1>
            </div>
          </div>
        </div>

      </div>

      {/* Upload */}

      <UploadLogs
        onUploadSuccess={() => {
          fetchLogs();
          fetchSummary();
        }}
      />

      <LogsChart summary={summary} />

      <div className="card shadow-sm p-4 mb-4">

        <h5 className="fw-bold mb-3">
            🔍 Search & Filters
        </h5>

        <div className="row g-3">

            {/* Search */}

            <div className="col-lg-6">
                <label className="form-label fw-semibold">
                    Search Logs
                </label>

                <div className="input-group">

                    <span className="input-group-text">
                        🔍
                    </span>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search by Actor, Action or Resource..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                    />

                </div>

            </div>

            {/* Severity */}

            <div className="col-lg-3">

                <label className="form-label fw-semibold">
                    Severity
                </label>

                <select
                    className="form-select"
                    value={severity}
                    onChange={(e) => {
                        setSeverity(e.target.value);
                        setPage(1);
                    }}
                >
                    <option value="">All Severity</option>
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                    <option value="CRITICAL">CRITICAL</option>
                </select>

            </div>

            {/* Sort */}

            <div className="col-lg-3">

                <label className="form-label fw-semibold">
                    Sort Order
                </label>

                <select
                    className="form-select"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                >
                    <option value="desc">Latest First</option>
                    <option value="asc">Oldest First</option>
                </select>

            </div>

        </div>

    </div>

      {/* Table */}

      <div className="card shadow">
        <div className="card-body">

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
              <p className="mt-3">Loading logs...</p>
            </div>
          ) : (
            <LogTable logs={logs} />
          )}

        </div>
      </div>

      {/* Pagination */}

      {totalPages > 1 && (
        <div className="d-flex justify-content-between align-items-center mt-4">

          <button
            className="btn btn-primary"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            ← Previous
          </button>

          <h5>
            Page {page} of {totalPages}
          </h5>

          <button
            className="btn btn-primary"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next →
          </button>

        </div>
      )}

      <footer className="mt-5 text-center text-muted">

        <hr />

        <h6 className="fw-bold">
            Security Audit Logs Dashboard
        </h6>

        <p className="mb-0">
            Developed by Ajay T © 2026
        </p>

      </footer>

    </div>
  );
}

export default Dashboard;