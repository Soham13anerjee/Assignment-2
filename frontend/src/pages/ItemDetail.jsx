import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:4001/api/items/' + id)
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(setItem)
      .catch(() => navigate('/'));
  }, [id, navigate]);

  if (!item) return <p style={{textAlign: 'center', padding: '40px', color: '#7f8c8d'}}>Loading...</p>;

  return (
    <div style={{maxWidth: '800px', margin: '0 auto', padding: '40px 20px'}}>
      <button onClick={() => navigate('/')} style={{
        background: '#667eea',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
        marginBottom: '30px',
        transition: 'background 0.3s'
      }}
      onMouseOver={(e) => e.target.style.background = '#764ba2'}
      onMouseOut={(e) => e.target.style.background = '#667eea'}>
        ← Back to Products
      </button>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '40px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        border: '1px solid #e0e0e0'
      }}>
        <h1 style={{color: '#333', fontSize: '32px', fontWeight: 'bold', marginBottom: '20px'}}>{item.name}</h1>
        <div style={{marginBottom: '30px'}}>
          <p style={{color: '#7f8c8d', fontSize: '16px', marginBottom: '15px'}}>📦 <strong>Category:</strong> {item.category}</p>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '30px',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <p style={{fontSize: '14px', margin: '0 0 10px 0', opacity: 0.9}}>Price</p>
          <p style={{fontSize: '36px', fontWeight: 'bold', margin: 0}}>${item.price}</p>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;