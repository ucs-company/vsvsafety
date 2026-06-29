import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Products from '../pages/Products';
import KnowledgeCenter from '../pages/KnowledgeCenter';
import Contact from '../pages/Contact';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/knowledge-center" element={<KnowledgeCenter />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}
