import './index.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Products from './components/Products'
import Offers from './components/Offers'
import Reviews from './components/Reviews'
import Brands from './components/Brands'
import Footer from './components/Footer'
import WeddingCollection from './pages/WeddingCollection'
import ProductDetail from './pages/ProductDetail'
import Contact from './pages/Contact'

function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <Products />
      <Offers />
      <Reviews />
      <Brands />
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/collections/wedding" element={<WeddingCollection />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default App
