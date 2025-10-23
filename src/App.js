import './App.css';
import { BrowserRouter, Routes, Route , useParams } from 'react-router-dom';
import Layout from './components/layouts/Layout';
import Hero from './pages/Hero';
import Rectangle from './pages/Rectangle';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Category from './pages/Category';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><Hero /><Rectangle /><Products /></Layout>} />
        <Route path="products/:id" element={<Layout><ProductDetail /></Layout>} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/on-sale" element={<Layout><Category /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
