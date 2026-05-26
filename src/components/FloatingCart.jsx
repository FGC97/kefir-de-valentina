import { useEffect, useRef, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

function formatCOP(amount) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function FloatingCart({ onClick }) {
  const { cartCount, cartTotal } = useCart()
  const [visible, setVisible] = useState(false)
  const [bump, setBump] = useState(false)
  const prevCount = useRef(0)

  // Appear/disappear with cart items
  useEffect(() => {
    if (cartCount > 0) {
      setVisible(true)
    } else {
      setVisible(false)
    }
  }, [cartCount])

  // Bump animation whenever count increases
  useEffect(() => {
    if (cartCount > prevCount.current) {
      setBump(true)
      const t = setTimeout(() => setBump(false), 500)
      prevCount.current = cartCount
      return () => clearTimeout(t)
    }
    prevCount.current = cartCount
  }, [cartCount])

  if (!visible) return null

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500
        ${bump ? 'scale-110' : 'scale-100'}
        md:left-auto md:translate-x-0 md:right-6 md:bottom-8`}
    >
      {/* Outer pulsing ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-30 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #25D366, #128C7E)' }}
      />

      {/* Button */}
      <button
        onClick={onClick}
        aria-label="Ver pedido"
        className="relative flex items-center gap-3 text-white rounded-full shadow-2xl pl-4 pr-5 py-3 active:scale-95 transition-transform duration-150 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
          boxShadow: '0 6px 24px rgba(37, 211, 102, 0.5)',
        }}
      >
        {/* Shine sweep */}
        <span className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine pointer-events-none" />

        {/* Count badge */}
        <span className="absolute -top-2 -left-2 bg-white text-accent text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow border-2 border-green-400 z-10">
          {cartCount}
        </span>

        <ShoppingBag size={20} className="flex-shrink-0" />

        <div className="flex flex-col items-start leading-none">
          <span className="text-xs font-sans font-medium opacity-85 uppercase tracking-wider">
            Mi Pedido
          </span>
          <span className="font-serif text-base font-bold">
            {formatCOP(cartTotal)}
          </span>
        </div>
      </button>
    </div>
  )
}
