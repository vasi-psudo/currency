import React from 'react';
import Menu from './menu';
import CurrencyConv from './currency';
import './apk.css'
import ThemeToggle from './themetoggle';

function App() {
  return (
    <div style={{ backgroundColor:'var(--bg-color)'}}>
      <ThemeToggle/>
      <Menu />
      <CurrencyConv />
    </div>
  );
}

export default App;