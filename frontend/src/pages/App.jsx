import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Items from './Items';
import ItemDetail from './ItemDetail';
import { DataProvider } from '../state/DataContext';

function App() {
  return (
    <DataProvider>
      <nav style={{
        padding: '20px 30px',
        borderBottom: '2px solid #e0e0e0',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <Link to="/" style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: 'white',
          textDecoration: 'none',
          transition: 'opacity 0.3s'
        }} onMouseOver={(e) => e.target.style.opacity = '0.8'} onMouseOut={(e) => e.target.style.opacity = '1'}>
          🛍️ Store
        </Link>
      </nav>
      <div style={{minHeight: 'calc(100vh - 80px)', background: '#f8f9fa', padding: '30px 0'}}>
        <Routes>
          <Route path="/" element={<Items />} />
          <Route path="/items/:id" element={<ItemDetail />} />
        </Routes>
      </div>
    </DataProvider>
  );
}

export default App;