import { useState } from 'react'
import { ShoppingCart, Check } from 'lucide-react'
import { useCart } from '../context/CartContext'

const PRODUCTS = [
  {
    id: 1,
    name: 'Kéfir Tradicional',
    flavor: 'Tradicional',
    price: 15000,
    emoji: '🥛',
    gradient: 'from-amber-50 to-yellow-50',
    accent: '#C0632A',
    description: 'El clásico original. Cremoso, ácido con equilibrio perfecto y cargado de cultivos vivos.',
    badge: 'Más vendido',
  },
  {
    id: 2,
    name: 'Kéfir de Arándanos',
    flavor: 'Arándanos',
    price: 17000,
    emoji: '🫐',
    gradient: 'from-purple-50 to-violet-50',
    accent: '#7C3AED',
    description: 'Suave acidez del kéfir con la dulzura natural del arándano. Rico en antioxidantes.',
    badge: 'Favorito',
  },
  {
    id: 3,
    name: 'Kéfir de Maracuyá',
    flavor: 'Maracuyá',
    price: 17000,
    emoji: '🍊',
    gradient: 'from-orange-50 to-amber-50',
    accent: '#EA580C',
    description: 'Tropical y refrescante. La pasión del maracuyá colombiano en cada sorbo de kéfir.',
    badge: 'Nuevo',
  },
]

function formatCOP(amount) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function Products() {
  return (
    <section id="productos" className="py-20 px-4 sm:px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-sans font-semibold tracking-widest uppercase text-accent mb-3">
            Catálogo
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
            Nuestros Sabores
          </h2>
          <p className="mt-2 font-sans text-primary/50 font-medium tracking-wide">
            Presentación 1 Litro · Entrega a domicilio
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="card group flex flex-col">
      {/* Image area */}
      <div className={`relative bg-gradient-to-br ${product.gradient} p-8 flex flex-col items-center justify-center min-h-52`}>
        {product.badge && (
          <span
            className="absolute top-4 left-4 text-xs font-sans font-bold px-3 py-1 rounded-full text-white"
            style={{ backgroundColor: product.accent }}
          >
            {product.badge}
          </span>
        )}

        {/* Bottle SVG + emoji overlay */}
        <div className="relative">
          <ProductBottleSVG color={product.accent} />
          <span className="absolute -bottom-2 -right-3 text-3xl">{product.emoji}</span>
        </div>

        <div className="mt-4 text-center">
          <span className="inline-block bg-white/70 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-sans font-semibold text-primary/70 border border-white/50">
            1 Litro
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-serif text-xl font-semibold text-primary">{product.name}</h3>
          <p className="font-sans text-sm text-primary/55 leading-relaxed mt-1">{product.description}</p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
          <div>
            <p className="font-sans text-xs text-primary/40 uppercase tracking-wider">Precio 1L</p>
            <p className="font-serif text-2xl font-bold text-primary">{formatCOP(product.price)}</p>
          </div>

          <button
            onClick={handleAdd}
            className={`flex items-center gap-2 font-sans font-semibold text-sm px-4 py-2.5 rounded-xl transition-all duration-300 active:scale-95 ${
              added
                ? 'bg-green-500 text-white scale-95'
                : 'bg-accent hover:bg-accent-hover text-white'
            }`}
          >
            {added ? (
              <>
                <Check size={15} />
                <span>¡Añadido!</span>
              </>
            ) : (
              <>
                <ShoppingCart size={15} />
                <span>Añadir</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

function ProductBottleSVG({ color }) {
  return (
    <svg viewBox="0 0 100 160" className="w-24 h-36 drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="38" y="4" width="24" height="12" rx="4" fill={color} />
      <rect x="40" y="14" width="20" height="14" rx="3" fill="#F7F4EB" stroke="#E8E0D0" strokeWidth="1" />
      <path
        d="M28 30 Q25 40 25 52 L25 130 Q25 145 50 145 Q75 145 75 130 L75 52 Q75 40 72 30 Z"
        fill="white"
        stroke="#E8E0D0"
        strokeWidth="1"
      />
      <path
        d="M27 68 L27 128 Q27 143 50 143 Q73 143 73 128 L73 68 Z"
        fill={color}
        opacity="0.12"
      />
      <rect x="32" y="62" width="36" height="58" rx="5" fill="white" stroke="#E8E0D0" strokeWidth="0.8" />
      <text x="50" y="82" textAnchor="middle" fontSize="5.5" fontFamily="Georgia, serif" fill="#2C1A11" fontWeight="bold">
        Kéfir de
      </text>
      <text x="50" y="91" textAnchor="middle" fontSize="5.5" fontFamily="Georgia, serif" fill="#2C1A11" fontWeight="bold">
        Valentina
      </text>
      <text x="50" y="104" textAnchor="middle" fontSize="5" fontFamily="sans-serif" fill={color} fontWeight="bold">
        ARTESANAL
      </text>
      <text x="50" y="114" textAnchor="middle" fontSize="4.5" fontFamily="sans-serif" fill="#2C1A11" opacity="0.5">
        1 Litro
      </text>
      <path d="M30 38 Q32 46 31 56" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </svg>
  )
}
