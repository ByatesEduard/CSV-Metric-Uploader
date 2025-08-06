import React, { useState } from "react";

function FilterSection({ data, onFilterChange, columns }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedColumns, setSelectedColumns] = useState(columns || []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onFilterChange({ searchTerm: value, selectedColumns });
  };

  const handleColumnToggle = (column) => {
    const newSelected = selectedColumns.includes(column)
      ? selectedColumns.filter(col => col !== column)
      : [...selectedColumns, column];
    
    setSelectedColumns(newSelected);
    onFilterChange({ searchTerm, selectedColumns: newSelected });
  };

  const handleSelectAll = () => {
    const allColumns = columns || [];
    setSelectedColumns(allColumns);
    onFilterChange({ searchTerm, selectedColumns: allColumns });
  };

  const handleSelectNone = () => {
    setSelectedColumns([]);
    onFilterChange({ searchTerm, selectedColumns: [] });
  };

  if (!data || data.length === 0) return null;

  return (
    <div style={{ 
      background: "#181818", 
      padding: 20, 
      borderRadius: 8, 
      marginBottom: 20,
      border: "1px solid #333"
    }}>
      <h3 style={{ color: "#90ee90", marginTop: 0, marginBottom: 16 }}>Фільтрація та налаштування</h3>
      
      {/* Пошук */}
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: "block", marginBottom: 8, color: "#90ee90" }}>
          Пошук по тексту:
        </label>
        <input
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Введіть текст для пошуку..."
          style={{
            width: "100%",
            padding: "8px 12px",
            background: "#232323",
            border: "1px solid #333",
            borderRadius: "4px",
            color: "#90ee90",
            fontSize: "14px"
          }}
        />
      </div>

      {/* Вибір колонок */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <label style={{ color: "#90ee90", fontWeight: "bold" }}>
            Вибір колонок для відображення:
          </label>
          <div>
            <button
              onClick={handleSelectAll}
              style={{
                background: "#333",
                color: "#90ee90",
                border: "1px solid #555",
                padding: "4px 8px",
                marginRight: "8px",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Всі
            </button>
            <button
              onClick={handleSelectNone}
              style={{
                background: "#333",
                color: "#90ee90",
                border: "1px solid #555",
                padding: "4px 8px",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Жодної
            </button>
          </div>
        </div>
        
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", 
          gap: "8px",
          maxHeight: "200px",
          overflowY: "auto"
        }}>
          {(columns || []).map(column => (
            <label key={column} style={{ 
              display: "flex", 
              alignItems: "center", 
              color: "#90ee90",
              cursor: "pointer"
            }}>
              <input
                type="checkbox"
                checked={selectedColumns.includes(column)}
                onChange={() => handleColumnToggle(column)}
                style={{ marginRight: "8px" }}
              />
              {column}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FilterSection; 