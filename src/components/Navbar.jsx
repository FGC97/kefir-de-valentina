import { ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Navbar({ onOpenCart }) {
  const { cartCount } = useCart()
  const hasItems = cartCount > 0

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">🥛</span>
          <div>
            <p className="font-serif font-semibold text-primary leading-none text-lg">
              Kéfir de Valentina
            </p>
            <p className="text-xs text-primary/50 font-sans tracking-widest uppercase">
              Artesanal · Natural
            </p>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-sans font-medium text-primary/70">
          <a href="#beneficios" className="hover:text-primary transition-colors">Beneficios</a>
          <a href="#productos" className="hover:text-primary transition-colors">Productos</a>
          <a href="#productos" className="btn-primary !py-2 !px-5 text-sm">
            Hacer Pedido
          </a>
        </nav>

        {/* Cart button */}
        <button
          onClick={onOpenCart}
          aria-label="Abrir carrito"
          className={`relative flex items-center gap-2 rounded-full px-4 py-2 font-sans font-medium text-sm transition-all duration-300 group
            ${hasItems
              ? 'bg-accent text-white shadow-md hover:bg-accent-hover hover:shadow-lg'
              : 'bg-surface border border-border text-primary hover:border-accent hover:bg-accent-light'
            }`}
        >
          {/* Pulsing ring when has items */}
          {hasItems && (
            <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-25 pointer-events-none" />
          )}

          <ShoppingBag
            size={18}
            className={`transition-transform duration-200 ${hasItems ? 'text-white group-hover:scale-110' : 'text-primary group-hover:text-accent'}`}
          />
          <span className={hasItems ? 'text-white' : 'hidden sm:inline text-primary group-hover:text-accent'}>
            {hasItems ? `Mi Pedido (${cartCount})` : 'Mi Pedido'}
          </span>
        </button>
      </div>
    </header>
  )
}
