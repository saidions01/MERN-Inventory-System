import './styles/App.css';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Products from './components/Products';
import InsertProduct from './components/InsertProduct';
import UpdateProduct from './components/UpdateProduct';
import About from './components/About';

import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="app-container">
      <Navbar title="IMS" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/insertproduct" element={<InsertProduct />} />
        <Route path="/updateproduct/:id" element={<UpdateProduct />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;
