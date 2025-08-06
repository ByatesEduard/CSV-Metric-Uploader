import React, { useState } from "react";
import Papa from "papaparse";

function CSVUploader({ onData }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    setError(null);
    let rows = [];
    Papa.parse(file, {
      header: true,
      worker: true,
      step: function(results) {
        rows.push(results.data);
      },
      complete: function() {
        setLoading(false);
        onData(rows);
      },
      error: function(err) {
        setLoading(false);
        setError("Помилка: " + err.message);
      }
    });
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      {loading && <div style={{ color: '#90ee90' }}>Завантаження...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  );
}

export default CSVUploader;