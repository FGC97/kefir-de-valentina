const benefits = [
  {
    icon: '🦠',
    title: 'Salud Intestinal',
    description:
      'Miles de millones de probióticos vivos que equilibran tu microbiota y fortalecen tu sistema digestivo naturalmente.',
  },
  {
    icon: '🌿',
    title: '100% Natural',
    description:
      'Sin conservantes, sin colorantes, sin azúcares añadidos. Solo leche fresca y cultivos vivos de kéfir genuino.',
  },
  {
    icon: '🤲',
    title: 'Proceso Artesanal',
    description:
      'Fermentado con paciencia y cuidado, usando gránulos de kéfir auténticos transmitidos de generación en generación.',
  },
  {
    icon: '🍶',
    title: 'Presentación 1 Litro',
    description:
      'Pensado para toda la familia. Un litro de bienestar que rinde más, almacena fácil y llega directo a tu puerta.',
  },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="bg-surface py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-sans font-semibold tracking-widest uppercase text-accent mb-3">
            ¿Por qué elegirnos?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary">
            Más que un alimento,
            <br />
            <em className="not-italic text-accent">un hábito de vida</em>
          </h2>
          <p className="mt-4 font-sans text-primary/60 max-w-xl mx-auto leading-relaxed">
            Cada botella de Kéfir de Valentina es una elección consciente por tu bienestar y el de tu familia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <BenefitCard key={i} {...b} />
          ))}
        </div>
      </div>
    </section>
  )
}

function BenefitCard({ icon, title, description }) {
  return (
    <div className="bg-background rounded-2xl p-6 border border-border shadow-soft flex flex-col gap-4 hover:border-accent/30 hover:shadow-md transition-all duration-200">
      <div className="w-12 h-12 bg-brand-pastel rounded-xl flex items-center justify-center text-2xl">
        {icon}
      </div>
      <div>
        <h3 className="font-serif text-lg font-semibold text-primary mb-2">{title}</h3>
        <p className="font-sans text-sm text-primary/60 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}
