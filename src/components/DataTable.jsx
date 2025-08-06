import React from "react";
import { FixedSizeList as List } from "react-window";

const ROW_HEIGHT = 35;
const TABLE_HEIGHT = 400;

function DataTable({ data, filters = {} }) {
  if (!data || data.length === 0) return <div>Дані не завантажено</div>;
  
  // Фільтрація даних
  let filteredData = data;
  
  // Фільтр по тексту
  if (filters.searchTerm) {
    const searchLower = filters.searchTerm.toLowerCase();
    filteredData = data.filter(row => 
      Object.values(row).some(value => 
        String(value).toLowerCase().includes(searchLower)
      )
    );
  }
  
  // Фільтр по колонках
  if (filters.selectedColumns && filters.selectedColumns.length > 0) {
    filteredData = filteredData.map(row => {
      const filteredRow = {};
      filters.selectedColumns.forEach(col => {
        if (row[col] !== undefined) {
          filteredRow[col] = row[col];
        }
      });
      return filteredRow;
    });
  }
  
  const columns = filters.selectedColumns && filters.selectedColumns.length > 0 
    ? filters.selectedColumns 
    : Object.keys(data[0]);

  const Row = ({ index, style }) => (
    <div style={{
      ...style,
      display: 'flex',
      background: index % 2 ? '#232323' : '#181818',
      color: '#90ee90',
      borderBottom: '1px solid #333',
      fontSize: 14
    }}>
      {columns.map(col => (
        <div key={col} style={{ flex: 1, padding: '0 8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {filteredData[index] ? filteredData[index][col] : ''}
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ background: '#181818', borderRadius: 8, overflow: 'hidden', marginBottom: 24 }}>
      <div style={{ 
        display: 'flex', 
        background: '#222', 
        color: '#90ee90', 
        fontWeight: 'bold', 
        borderBottom: '2px solid #333', 
        fontSize: 15 
      }}>
        {columns.map(col => (
          <div key={col} style={{ flex: 1, padding: '6px 8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {col}
          </div>
        ))}
      </div>
      
      {filteredData.length === 0 ? (
        <div style={{ padding: 20, textAlign: 'center', color: '#666' }}>
          Немає даних, що відповідають фільтрам
        </div>
      ) : (
        <List
          height={TABLE_HEIGHT}
          itemCount={filteredData.length}
          itemSize={ROW_HEIGHT}
          width={"100%"}
        >
          {Row}
        </List>
      )}
      
      <div style={{ 
        padding: '8px 16px', 
        background: '#222', 
        color: '#666', 
        fontSize: 12,
        borderTop: '1px solid #333'
      }}>
        Показано {filteredData.length} з {data.length} рядків
      </div>
    </div>
  );
}

export default DataTable;