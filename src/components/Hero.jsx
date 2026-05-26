import { ArrowDown, Leaf, Star } from 'lucide-react'

export default function Hero() {
  const scrollToProducts = () => {
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen pt-16 flex items-center bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-0 w-full">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* Left – Copy */}
          <div className="order-2 md:order-1 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 bg-brand-pastel border border-accent/20 rounded-full px-4 py-1.5 w-fit">
              <Leaf size={14} className="text-accent" />
              <span className="text-xs font-sans font-medium text-accent tracking-widest uppercase">
                100% Artesanal · Colombia
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-tight">
              El bienestar que tu{' '}
              <em className="not-italic text-accent">cuerpo siente</em>,
              <br />
              hecho con amor.
            </h1>

            <p className="font-sans text-lg text-primary/60 leading-relaxed max-w-md">
              <strong className="text-primary font-medium">Kéfir de Valentina</strong> lleva a tu mesa
              un kéfir vivo, fermentado artesanalmente, en presentación familiar de{' '}
              <span className="font-semibold text-accent">1 Litro</span>.
              Cuida tu microbiota y disfruta cada sorbo.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <button onClick={scrollToProducts} className="btn-primary flex items-center gap-2">
                <span>Ver Sabores</span>
                <ArrowDown size={16} />
              </button>
              <div className="flex items-center gap-2 text-primary/50">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className="font-sans text-sm">+200 familias felices</span>
              </div>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              {['Sin conservantes', 'Con probióticos vivos', 'Entrega a domicilio'].map(badge => (
                <span
                  key={badge}
                  className="bg-surface border border-border rounded-full px-3 py-1 text-xs font-sans font-medium text-primary/70"
                >
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right – Hero Image */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative w-72 h-72 sm:w-96 sm:h-96">
              {/* Decorative blob background */}
              <div className="absolute inset-0 bg-brand-pastel rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 bg-brand-pastel-orange rounded-[60%_40%_30%_70%/60%_30%_70%_40%] animate-[spin_15s_linear_infinite_reverse] opacity-60" />

              {/* Centered kefir illustration (SVG placeholder) */}
              <div className="absolute inset-0 flex items-center justify-center">
                <KefirBottleIllustration />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-soft px-4 py-3 border border-border">
                <p className="font-serif text-2xl font-bold text-accent">1L</p>
                <p className="font-sans text-xs text-primary/60">Presentación Familiar</p>
              </div>
              <div className="absolute -top-4 -left-4 bg-accent rounded-2xl shadow-md px-3 py-2">
                <p className="font-sans text-xs font-bold text-white uppercase tracking-wider">Desde</p>
                <p className="font-serif text-lg font-bold text-white">$15.000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function KefirBottleIllustration() {
  return (
    <svg viewBox="0 0 200 300" className="w-48 h-72 drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Bottle cap */}
      <rect x="80" y="10" width="40" height="20" rx="6" fill="#C0632A" />
      {/* Bottle neck */}
      <rect x="85" y="28" width="30" height="25" rx="4" fill="#F7F4EB" stroke="#E8E0D0" strokeWidth="1.5" />
      {/* Bottle body */}
      <path
        d="M65 55 Q60 70 60 90 L60 230 Q60 250 100 250 Q140 250 140 230 L140 90 Q140 70 135 55 Z"
        fill="#FDFBF7"
        stroke="#E8E0D0"
        strokeWidth="1.5"
      />
      {/* Liquid fill */}
      <path
        d="M63 120 Q61 110 61 100 L61 228 Q61 248 100 248 Q139 248 139 228 L139 100 Q139 110 137 120 Z"
        fill="#FEF9C3"
        opacity="0.8"
      />
      {/* Label background */}
      <rect x="68" y="110" width="64" height="100" rx="8" fill="white" stroke="#E8E0D0" strokeWidth="1" />
      {/* Label content */}
      <text x="100" y="135" textAnchor="middle" fontSize="8" fontFamily="Georgia, serif" fill="#2C1A11" fontWeight="bold">
        Kéfir de
      </text>
      <text x="100" y="147" textAnchor="middle" fontSize="8" fontFamily="Georgia, serif" fill="#2C1A11" fontWeight="bold">
        Valentina
      </text>
      <line x1="74" y1="155" x2="126" y2="155" stroke="#E8E0D0" strokeWidth="0.8" />
      <text x="100" y="168" textAnchor="middle" fontSize="6.5" fontFamily="sans-serif" fill="#C0632A">
        ARTESANAL
      </text>
      <text x="100" y="180" textAnchor="middle" fontSize="6" fontFamily="sans-serif" fill="#2C1A11" opacity="0.6">
        1 Litro
      </text>
      {/* Shine */}
      <path d="M72 70 Q75 80 74 100" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      {/* Bubbles */}
      <circle cx="85" cy="95" r="3" fill="#C0632A" opacity="0.2" />
      <circle cx="115" cy="88" r="2" fill="#C0632A" opacity="0.15" />
      <circle cx="95" cy="82" r="1.5" fill="#C0632A" opacity="0.2" />
    </svg>
  )
}
