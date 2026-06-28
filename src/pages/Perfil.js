import React from 'react';

function Perfil() {
  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2 style={{ color: '#1a5276', textAlign: 'center' }}>👤 Perfil</h2>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '10px',
        padding: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          backgroundColor: '#1a5276',
          margin: '0 auto 15px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '40px'
        }}>👤</div>
        <h3 style={{ margin: '0 0 5px' }}>Alan Martins</h3>
        <p style={{ color: '#666', margin: '0 0 20px' }}>alan@email.com</p>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '20px' }}>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '24px', color: '#1a5276' }}>5</div>
            <div style={{ color: '#666', fontSize: '13px' }}>Vitórias</div>
          </div>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '24px', color: '#1a5276' }}>5</div>
            <div style={{ color: '#666', fontSize: '13px' }}>Derrotas</div>
          </div>
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '24px', color: '#1a5276' }}>70</div>
            <div style={{ color: '#666', fontSize: '13px' }}>Pontos</div>
          </div>
        </div>
        <button style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#e74c3c',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          cursor: 'pointer'
        }}>
          Sair
        </button>
      </div>
    </div>
  );
}

export default Perfil;