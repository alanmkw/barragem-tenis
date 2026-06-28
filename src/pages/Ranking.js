import React from 'react';

function Ranking() {
  const jogadores = [
    { pos: 1, nome: 'Joao Silva', pontos: 150, vitorias: 10, derrotas: 2 },
    { pos: 2, nome: 'Pedro Santos', pontos: 120, vitorias: 8, derrotas: 3 },
    { pos: 3, nome: 'Carlos Lima', pontos: 90, vitorias: 6, derrotas: 4 },
    { pos: 4, nome: 'Alan Martins', pontos: 70, vitorias: 5, derrotas: 5 },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1a5276', textAlign: 'center' }}>Ranking</h2>
      {jogadores.map((j) => (
        <div key={j.pos} style={{
          backgroundColor: j.pos === 1 ? '#fef9e7' : 'white',
          border: '1px solid #ddd',
          borderRadius: '10px',
          padding: '15px',
          marginBottom: '10px',
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#1a5276', minWidth: '30px' }}>
            {j.pos}
          </span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{j.nome}</div>
            <div style={{ color: '#666', fontSize: '13px' }}>{j.vitorias}V | {j.derrotas}D</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#1a5276' }}>{j.pontos}</div>
            <div style={{ color: '#666', fontSize: '12px' }}>pontos</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Ranking;