import './App.css';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Products from './components/Products';
import InsertProduct from './components/InsertProduct';
import UpdateProduct from './components/UpdateProduct';
import About from './components/About';
import { useState } from 'react';

import { Routes, Route } from 'react-router-dom';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="app-container">
      <Navbar 
        title="IMS" 
        onSearch={handleSearch}
        searchTerm={searchTerm}
        onClearSearch={clearSearch}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products searchTerm={searchTerm} />} />
        <Route path="/insertproduct" element={<InsertProduct />} />
        <Route path="/updateproduct/:id" element={<UpdateProduct />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;