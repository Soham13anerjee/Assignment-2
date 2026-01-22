import React, { useEffect } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';

function Items() {
  const { items, fetchItems, error } = useData();

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  if (error) return <p style={{color: '#e74c3c', textAlign: 'center', padding: '20px', fontSize: '16px'}}>Error: {error}</p>;
  if (!items || items.length === 0) return <p style={{textAlign: 'center', padding: '20px', color: '#7f8c8d', fontSize: '16px'}}>Loading...</p>;

  return (
    <div style={{maxWidth: '1200px', margin: '0 auto', padding: '20px'}}>
      <h1 style={{textAlign: 'center', color: '#333', marginBottom: '40px', fontSize: '32px', fontWeight: 'bold'}}>Our Products</h1>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '25px'
      }}>
        {items.map(item => (
          <Link key={item.id} to={'/items/' + item.id} style={{textDecoration: 'none'}}>
            <div style={{
              background: 'white',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid #e0e0e0'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.15)';
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              <div>
                <h3 style={{color: '#333', marginBottom: '10px', fontSize: '18px', fontWeight: '600'}}>{item.name}</h3>
                <p style={{color: '#7f8c8d', margin: '8px 0', fontSize: '14px'}}>📦 {item.category}</p>
              </div>
              <p style={{color: '#667eea', fontSize: '20px', fontWeight: 'bold', marginTop: '15px'}}>${item.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Items;