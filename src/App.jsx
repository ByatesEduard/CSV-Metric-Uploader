import React, { useState } from "react";
import CSVUploader from "../src/components/CSVUploader";
import DataTable from "../src/components/DataTable";
import ChartSection from "../src/components/ChartSection";
import AdvancedCharts from "../src/components/AdvancedCharts";
import FilterSection from "../src/components/FilterSection";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({ searchTerm: "", selectedColumns: [] });

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleDataLoad = (newData) => {
    setData(newData);
    if (newData.length > 0) {
      setFilters({
        searchTerm: "",
        selectedColumns: Object.keys(newData[0])
      });
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#121212", color: "#90ee90", fontFamily: 'Segoe UI, Arial, sans-serif', padding: 0, margin: 0 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 32 }}>
        <h1 style={{ color: "#90ee90", textAlign: "center", marginBottom: 32 }}>CSV Viewer & Chart Platform</h1>
        
        <CSVUploader onData={handleDataLoad} />
        
        {data.length > 0 && (
          <>
            <FilterSection 
              data={data} 
              onFilterChange={handleFilterChange}
              columns={data.length > 0 ? Object.keys(data[0]) : []}
            />
            
            <DataTable data={data} filters={filters} />
            
            <ChartSection data={data} />
            
            <AdvancedCharts data={data} />
          </>
        )}
        
        <div style={{ color: '#666', marginTop: 40, textAlign: 'center', fontSize: 13 }}>
          Powered by PapaParse, react-window, Chart.js.
        </div>
      </div>
    </div>
  );
}

export default App;
