import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Benefits from './components/Benefits'
import Products from './components/Products'
import CheckoutModal from './components/CheckoutModal'
import FloatingCart from './components/FloatingCart'
import Footer from './components/Footer'

export default function App() {
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      <Navbar onOpenCart={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Benefits />
        <Products />
      </main>
      <Footer />
      <FloatingCart onClick={() => setCartOpen(true)} />
      <CheckoutModal isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </CartProvider>
  )
}
