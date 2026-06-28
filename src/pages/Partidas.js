import React from 'react';

function Partidas() {
  const partidas = [
    { data: '25/06/2026', jogador1: 'João Silva', jogador2: 'Pedro Santos', placar: '6-3, 6-4', vencedor: 'João Silva' },
    { data: '22/06/2026', jogador1: 'Carlos Lima', jogador2: 'Alan Martins', placar: '7-5, 4-6, 6-3', vencedor: 'Carlos Lima' },
    { data: '20/06/2026', jogador1: 'Pedro Santos', jogador2: 'Alan Martins', placar: '6-2, 6-1', vencedor: 'Pedro Santos' },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#1a5276', textAlign: 'center' }}>🎾 Partidas</h2>
      {partidas.map((p, index) => (
        <div key={index} style={{
          backgroundColor: 'white',
          border: '1px solid #ddd',
          borderRadius: '10px',
          padding: '15px',
          marginBottom: '10px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ color: '#666', fontSize: '12px', marginBottom: '8px' }}>📅 {p.data}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{ fontWeight: p.vencedor === p.jogador1 ? 'bold' : 'normal', fontSize: '15px' }}>{p.jogador1}</div>
              {p.vencedor === p.jogador1 && <div style={{ color: 'green', fontSize: '12px' }}>🏆 Vencedor</div>}
            </div>
            <div style={{ textAlign: 'center', padding: '0 10px' }}>
              <div style={{ fontWeight: 'bold', color: '#1a5276', fontSize: '16px' }}>{p.placar}</div>
            </div>
            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{ fontWeight: p.vencedor === p.jogador2 ? 'bold' : 'normal', fontSize: '15px' }}>{p.jogador2}</div>
              {p.vencedor === p.jogador2 && <div style={{ color: 'green', fontSize: '12px' }}>🏆 Vencedor</div>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Partidas;