import React, { useState } from "react";
import { Line, Bar, Pie, Scatter } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title
} from "chart.js";

ChartJS.register(
  LineElement,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title
);

function getNumericColumns(data) {
  if (!data || data.length === 0) return [];
  const columns = Object.keys(data[0]);
  return columns.filter(col => 
    data.some(row => !isNaN(parseFloat(row[col])) && row[col] !== "")
  );
}

function getCategoricalColumns(data) {
  if (!data || data.length === 0) return [];
  const columns = Object.keys(data[0]);
  return columns.filter(col => 
    data.some(row => row[col] && typeof row[col] === 'string')
  );
}

const AdvancedCharts = ({ data }) => {
  const [selectedChartType, setSelectedChartType] = useState("line");
  const [xColumn, setXColumn] = useState("");
  const [yColumn, setYColumn] = useState("");

  if (!data || data.length === 0) return null;

  const numericColumns = getNumericColumns(data);
  const categoricalColumns = getCategoricalColumns(data);
  const allColumns = Object.keys(data[0]);

  // Автоматично встановлюємо перші колонки якщо не вибрані
  if (!xColumn && allColumns.length > 0) setXColumn(allColumns[0]);
  if (!yColumn && numericColumns.length > 0) setYColumn(numericColumns[0]);

  const chartData = {
    labels: data.map(row => row[xColumn] || ""),
    datasets: [{
      label: yColumn,
      data: data.map(row => Number(row[yColumn]) || 0),
      borderColor: "#90ee90",
      backgroundColor: "rgba(144,238,144,0.2)",
      tension: 0.2,
      pointRadius: 0,
    }]
  };

  const barData = {
    labels: data.map(row => row[xColumn] || ""),
    datasets: [{
      label: yColumn,
      data: data.map(row => Number(row[yColumn]) || 0),
      backgroundColor: "rgba(144,238,144,0.8)",
      borderColor: "#90ee90",
      borderWidth: 1,
    }]
  };

  const pieData = {
    labels: data.slice(0, 10).map(row => row[xColumn] || ""),
    datasets: [{
      data: data.slice(0, 10).map(row => Number(row[yColumn]) || 0),
      backgroundColor: [
        "#90ee90", "#32cd32", "#228b22", "#006400", "#008000",
        "#00ff00", "#7fff00", "#adff2f", "#9acd32", "#6b8e23"
      ],
    }]
  };

  const scatterData = {
    datasets: [{
      label: `${yColumn} vs ${xColumn}`,
      data: data.map(row => ({
        x: Number(row[xColumn]) || 0,
        y: Number(row[yColumn]) || 0
      })),
      backgroundColor: "rgba(144,238,144,0.6)",
      borderColor: "#90ee90",
      pointRadius: 4,
    }]
  };

  const commonOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#90ee90" } },
      tooltip: { enabled: true },
      title: {
        display: true,
        text: `${selectedChartType.toUpperCase()} Chart`,
        color: "#90ee90"
      }
    },
    scales: {
      x: { 
        ticks: { color: "#90ee90" }, 
        grid: { color: "#333" } 
      },
      y: { 
        ticks: { color: "#90ee90" }, 
        grid: { color: "#333" } 
      },
    },
  };

  const renderChart = () => {
    switch (selectedChartType) {
      case "line":
        return <Line data={chartData} options={commonOptions} />;
      case "bar":
        return <Bar data={barData} options={commonOptions} />;
      case "pie":
        return <Pie data={pieData} options={commonOptions} />;
      case "scatter":
        return <Scatter data={scatterData} options={commonOptions} />;
      default:
        return <Line data={chartData} options={commonOptions} />;
    }
  };

  return (
    <div style={{ background: "#181818", padding: 20, borderRadius: 10, marginTop: 20 }}>
      <h3 style={{ color: "#90ee90", marginTop: 0, marginBottom: 20 }}>Розширені графіки</h3>
      
      {/* Контроли для вибору типу графіка та колонок */}
      <div style={{ marginBottom: 20, display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <div>
          <label style={{ color: "#90ee90", display: "block", marginBottom: 4 }}>Тип графіка:</label>
          <select
            value={selectedChartType}
            onChange={(e) => setSelectedChartType(e.target.value)}
            style={{
              background: "#232323",
              color: "#90ee90",
              border: "1px solid #333",
              borderRadius: "4px",
              padding: "6px 8px"
            }}
          >
            <option value="line">Лінійний</option>
            <option value="bar">Стовпчиковий</option>
            <option value="pie">Круговий</option>
            <option value="scatter">Діаграма розсіювання</option>
          </select>
        </div>

        <div>
          <label style={{ color: "#90ee90", display: "block", marginBottom: 4 }}>X колонка:</label>
          <select
            value={xColumn}
            onChange={(e) => setXColumn(e.target.value)}
            style={{
              background: "#232323",
              color: "#90ee90",
              border: "1px solid #333",
              borderRadius: "4px",
              padding: "6px 8px"
            }}
          >
            {allColumns.map(col => (
              <option key={col} value={col}>{col}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ color: "#90ee90", display: "block", marginBottom: 4 }}>Y колонка:</label>
          <select
            value={yColumn}
            onChange={(e) => setYColumn(e.target.value)}
            style={{
              background: "#232323",
              color: "#90ee90",
              border: "1px solid #333",
              borderRadius: "4px",
              padding: "6px 8px"
            }}
          >
            {numericColumns.map(col => (
              <option key={col} value={col}>{col}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Графік */}
      <div style={{ height: "400px" }}>
        {renderChart()}
      </div>
    </div>
  );
};

export default AdvancedCharts; 