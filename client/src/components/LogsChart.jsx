import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function LogsChart({ summary }) {
  const data = {
    labels: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
    datasets: [
      {
        data: [
          summary.low || 0,
          summary.medium || 0,
          summary.high || 0,
          summary.critical || 0,
        ],
        backgroundColor: [
          "#14b8a6",
          "#f59e0b",
          "#f97316",
          "#dc2626",
        ],
        hoverBackgroundColor: [
          "#0f766e",
          "#d97706",
          "#ea580c",
          "#b91c1c",
        ],
        borderColor: "#ffffff",
        borderWidth: 4,
        hoverOffset: 18,
      },
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 20,
          boxWidth: 18,
          font: {
            size: 14,
            weight: "bold",
          },
        },
      },
      tooltip: {
        backgroundColor: "#0f172a",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 12,
      },
    },
  };

  return (
    <div className="card chart-card shadow-lg p-4 mb-4">
      <h4 className="fw-bold text-center mb-4">
        📊 Severity Distribution
      </h4>

      <div
        style={{
            width: "420px",
            maxWidth: "100%",
            margin: "auto",
        }}
      >
        <Pie data={data} options={options} />
      </div>
    </div>
  );
}

export default LogsChart;