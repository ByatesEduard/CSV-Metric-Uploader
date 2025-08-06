import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

function getFirstNumericColumn(data) {
  if (!data || data.length === 0) return null;
  const columns = Object.keys(data[0]);
  for (let col of columns) {
    if (data.some(row => !isNaN(parseFloat(row[col])) && row[col] !== "")) {
      return col;
    }
  }
  return null;
}

const ChartSection = ({ data }) => {
  if (!data || data.length === 0) return null;
  const columns = Object.keys(data[0]);
  const xKey = columns[0];
  const yKey = getFirstNumericColumn(data);
  if (!yKey) return <div style={{ color: '#90ee90' }}>Немає числових даних для графіка</div>;

  const labels = data.map(row => row[xKey]);
  const values = data.map(row => Number(row[yKey]));

  const chartData = {
    labels,
    datasets: [
      {
        label: `${yKey} vs ${xKey}`,
        data: values,
        borderColor: "#90ee90",
        backgroundColor: "rgba(144,238,144,0.15)",
        tension: 0.2,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#90ee90" } },
      tooltip: { enabled: true },
    },
    scales: {
      x: { ticks: { color: "#90ee90" }, grid: { color: "#333" } },
      y: { ticks: { color: "#90ee90" }, grid: { color: "#333" } },
    },
  };

  return (
    <div style={{ background: "#181818", padding: 20, borderRadius: 10, marginTop: 20 }}>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default ChartSection;