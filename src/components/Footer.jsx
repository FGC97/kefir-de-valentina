export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white/70 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🥛</span>
          <div>
            <p className="font-serif text-lg font-semibold text-white">Kéfir de Valentina</p>
            <p className="font-sans text-xs text-white/50 tracking-widest uppercase">
              Artesanal · Natural · Colombia
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center md:justify-end gap-6 font-sans text-sm">
          <a href="#beneficios" className="hover:text-white transition-colors">Beneficios</a>
          <a href="#productos" className="hover:text-white transition-colors">Productos</a>
          <a
            href="https://wa.me/573001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 font-sans text-xs text-white/30">
        <p>© {year} Kéfir de Valentina. Todos los derechos reservados.</p>
        <p>Hecho con ❤️ en Colombia</p>
      </div>
    </footer>
  )
}
