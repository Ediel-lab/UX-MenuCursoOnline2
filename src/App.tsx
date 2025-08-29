import React from 'react';
import ProductList from './components/ProductList';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎓 Menu de Cursos Online</h1>
        <p>Escolha o curso ideal para você</p>
      </header>
      <main>
        <ProductList />
      </main>
    </div>
  );
}

export default App;
