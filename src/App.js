import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Ranking from './pages/Ranking';
import Partidas from './pages/Partidas';
import Perfil from './pages/Perfil';

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'Arial', maxWidth: '100%' }}>
        <nav style={{
          backgroundColor: '#1a5276',
          padding: '10px',
          display: 'flex',
          justifyContent: 'space-around',
          position: 'fixed',
          bottom: 0,
          width: '100%',
          zIndex: 1000
        }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '12px', textAlign: 'center' }}>🏆<br/>Ranking</Link>
          <Link to="/partidas" style={{ color: 'white', textDecoration: 'none', fontSize: '12px', textAlign: 'center' }}>🎾<br/>Partidas</Link>
          <Link to="/perfil" style={{ color: 'white', textDecoration: 'none', fontSize: '12px', textAlign: 'center' }}>👤<br/>Perfil</Link>
          <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontSize: '12px', textAlign: 'center' }}>🔑<br/>Login</Link>
        </nav>
        <div style={{ paddingBottom: '70px' }}>
          <Routes>
            <Route path="/" element={<Ranking />} />
            <Route path="/partidas" element={<Partidas />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;