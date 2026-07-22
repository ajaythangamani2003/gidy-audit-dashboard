function LogTable({ logs }) {
  return (
    <div className="table-responsive">

      <table className="table table-hover table-striped table-bordered align-middle">

        <thead className="table-dark">
          <tr>
            <th>Actor</th>
            <th>Role</th>
            <th>Action</th>
            <th>Resource</th>
            <th>Resource Type</th>
            <th>IP Address</th>
            <th>Region</th>
            <th>Severity</th>
            <th>Status</th>
            <th style={{ minWidth: "180px" }}>Timestamp</th>
          </tr>
        </thead>

        <tbody>
          {logs.length === 0 ? (
            <tr>
              <td colSpan="10" className="text-center py-5">

                <h5 className="text-muted">
                    📭 No Audit Logs Found
                </h5>

                <small className="text-secondary">
                    Try changing the search keyword or filter.
                </small>

              </td>
            </tr>
          ) : (
            logs.map((log) => (
              <tr key={log._id}>
                <td>{log.actor}</td>

                <td>{log.role}</td>

                <td>{log.action}</td>

                <td>{log.resource}</td>

                <td>{log.resourceType}</td>

                <td>{log.ipAddress}</td>

                <td>{log.region}</td>

                <td>
                  <span
                    className={`badge ${
                      log.severity === "LOW"
                        ? "bg-success"
                        : log.severity === "MEDIUM"
                        ? "bg-warning text-dark"
                        : log.severity === "HIGH"
                        ? "bg-danger"
                        : "bg-dark"
                    }`}
                  >
                    {log.severity}
                  </span>
                </td>

                <td>
                  <span
                    className={`badge ${
                      log.status === "Resolved"
                        ? "bg-success"
                        : "bg-danger"
                    }`}
                  >
                    {log.status}
                  </span>
                </td>

                <td>{new Date(log.timestamp).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>

      </table>

    </div>
  );
}

export default LogTable;