# Kéfir de Valentina — Landing Page

Landing page minimalista y de alta conversión para venta de kéfir artesanal en Colombia.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3** (sistema de diseño personalizado)
- **lucide-react** (iconos)

## Inicio rápido

```bash
# 1. Instalar Node.js desde https://nodejs.org (versión LTS recomendada)

# 2. Instalar dependencias
npm install

# 3. Levantar servidor de desarrollo
npm run dev

# 4. Abrir http://localhost:5173
```

## Personalización

### Número de WhatsApp
En `src/components/CheckoutModal.jsx` cambia `WHATSAPP_NUMBER`:
```js
const WHATSAPP_NUMBER = '573001234567' // ← Tu número real (sin + ni espacios)
```

### Precios y productos
En `src/components/Products.jsx` modifica el arreglo `PRODUCTS`.

### Colores y tipografía
En `tailwind.config.js` ajusta la paleta bajo `theme.extend.colors`.

## Estructura

```
kefir-de-valentina/
├── src/
│   ├── context/
│   │   └── CartContext.jsx      # Estado global del carrito
│   ├── components/
│   │   ├── Navbar.jsx           # Barra de navegación + badge del carrito
│   │   ├── Hero.jsx             # Sección hero de impacto
│   │   ├── Benefits.jsx         # Propuesta de valor (grid de beneficios)
│   │   ├── Products.jsx         # Catálogo de productos
│   │   ├── CheckoutModal.jsx    # Drawer/Modal de checkout + WhatsApp
│   │   └── Footer.jsx           # Pie de página
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Tailwind + clases base
├── tailwind.config.js
├── vite.config.js
└── index.html
```
