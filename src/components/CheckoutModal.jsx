import { useState, useEffect, useRef } from 'react'
import html2canvas from 'html2canvas'
import {
  X, CheckCircle, Banknote, Building2,
  Minus, Plus, Copy, Check, ImagePlus, Trash2, Download, Share2,
} from 'lucide-react'
import { useCart } from '../context/CartContext'

function formatCOP(amount) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// ─── Configura aquí tus datos reales ───────────────────────────────────────
const WHATSAPP_NUMBER = '573012750213'

const TRANSFER_ACCOUNTS = [
  {
    id: 'nequi',
    name: 'Nequi',
    llave: '301 275 0213',
    tipo: 'Número de celular',
    logoColor: '#820AD1',
    bg: '#FAF0FE',
    border: '#D8B4FE',
    emoji: '💜',
  },
  {
    id: 'bancolombia',
    name: 'Bancolombia',
    llave: '123-456789-12', // ← Cambia por tu número de cuenta
    tipo: 'Cuenta de ahorros',
    logoColor: '#D97706',
    bg: '#FFFBEB',
    border: '#FCD34D',
    emoji: '🏦',
  },
  {
    id: 'nu',
    name: 'Nu Colombia',
    llave: '300 987 6543', // ← Cambia por tu número Nu
    tipo: 'Número de celular',
    logoColor: '#7C3AED',
    bg: '#F5F3FF',
    border: '#C4B5FD',
    emoji: '💜',
  },
]
// ───────────────────────────────────────────────────────────────────────────

// Builds a clean WhatsApp message without broken emojis
function buildWhatsAppMessage({ cart, cartTotal, form, metodoPago, selectedAccount, comprobante }) {
  const DIV = '────────────────────────────'

  const items = cart
    .map(i => {
      const total = formatCOP(i.price * i.quantity)
      return `  ${i.quantity}x ${i.name} 1L   *${total}*`
    })
    .join('\n')

  const pagoSection =
    metodoPago === 'transferencia'
      ? [
          `*Pago:* Transferencia bancaria`,
          selectedAccount
            ? `  Cuenta: ${selectedAccount.name}  |  Llave: ${selectedAccount.llave}`
            : '',
          comprobante ? `  _Comprobante adjunto en este chat_` : '',
        ]
          .filter(Boolean)
          .join('\n')
      : `*Pago:* Efectivo contra entrega\n  _Coordinaremos el cambio por este chat_`

  return [
    `*KEFIR DE VALENTINA — Nuevo pedido*`,
    DIV,
    `*Productos:*`,
    items,
    DIV,
    `*TOTAL: ${formatCOP(cartTotal)}*`,
    DIV,
    `*Entrega:*`,
    `  Nombre:    ${form.nombre}`,
    `  Tel:       ${form.telefono}`,
    `  Direccion: ${form.direccion}`,
    DIV,
    pagoSection,
    DIV,
  ]
    .filter(l => l !== null && l !== undefined)
    .join('\n')
}

export default function CheckoutModal({ isOpen, onClose }) {
  const { cart, cartTotal, removeFromCart, updateQuantity, clearCart } = useCart()

  const [form, setForm] = useState({ nombre: '', telefono: '', direccion: '' })
  const [errors, setErrors] = useState({})
  const [metodoPago, setMetodoPago] = useState(null)
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [comprobante, setComprobante] = useState(null)
  const [comprobantePreview, setComprobantePreview] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState(false)
  const [downloading, setDownloading] = useState(false)

  const fileInputRef = useRef(null)
  const receiptRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    if (metodoPago !== 'transferencia') {
      setSelectedAccount(null)
      setComprobante(null)
      setComprobantePreview(null)
    }
  }, [metodoPago])

  const validate = () => {
    const e = {}
    if (!form.nombre.trim()) e.nombre = 'El nombre es obligatorio'
    if (!form.telefono.trim()) {
      e.telefono = 'El teléfono es obligatorio'
    } else if (!/^\d{10}$/.test(form.telefono.replace(/\s/g, ''))) {
      e.telefono = 'Ingresa un teléfono válido de 10 dígitos'
    }
    if (!form.direccion.trim()) e.direccion = 'La dirección es obligatoria'
    if (!metodoPago) e.metodoPago = 'Selecciona un método de pago'
    return e
  }

  const handleConfirm = () => {
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return

    setSending(true)
    setTimeout(() => {
      const msg = encodeURIComponent(
        buildWhatsAppMessage({ cart, cartTotal, form, metodoPago, selectedAccount, comprobante })
      )
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer')
      setSending(false)
      setSuccess(true)
    }, 700)
  }

  const handleShareReceipt = async () => {
    if (!receiptRef.current) return
    setDownloading(true)
    try {
      const canvas = await html2canvas(receiptRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FDFBF7',
        logging: false,
      })
      const blob = await new Promise(res => canvas.toBlob(res, 'image/png'))
      const file = new File([blob], 'pedido-kefir-valentina.png', { type: 'image/png' })

      // Web Share API — abre el selector nativo del sistema (incluye WhatsApp)
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: 'Pedido — Kéfir de Valentina' })
          return
        } catch (err) {
          if (err.name === 'AbortError') return // el usuario canceló
          // si falla, cae al descargue manual
        }
      }

      // Fallback: descarga directa
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'pedido-kefir-valentina.png'
      link.click()
      URL.revokeObjectURL(url)
    } finally {
      setDownloading(false)
    }
  }

  const handleClose = () => {
    if (success) {
      clearCart()
      setSuccess(false)
      setForm({ nombre: '', telefono: '', direccion: '' })
      setMetodoPago(null)
      setSelectedAccount(null)
      setComprobante(null)
      setComprobantePreview(null)
    }
    onClose()
  }

  const handleField = (field, value) => {
    setForm(f => ({ ...f, [field]: value }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }))
  }

  const handleCopy = (account) => {
    navigator.clipboard.writeText(account.llave).then(() => {
      setCopiedId(account.id)
      setTimeout(() => setCopiedId(null), 2000)
    })
  }

  const handleComprobanteChange = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (comprobantePreview) URL.revokeObjectURL(comprobantePreview)
    setComprobante(file)
    setComprobantePreview(URL.createObjectURL(file))
  }

  const removeComprobante = () => {
    if (comprobantePreview) URL.revokeObjectURL(comprobantePreview)
    setComprobante(null)
    setComprobantePreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const selectMetodo = (id) => {
    setMetodoPago(id)
    setErrors(e => ({ ...e, metodoPago: undefined }))
  }

  if (!isOpen) return null

  const orderDate = new Date().toLocaleDateString('es-CO', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={handleClose}
      />

      {/* Hidden receipt DOM node for html2canvas */}
      <div
        ref={receiptRef}
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          width: '380px',
          background: '#FDFBF7',
          fontFamily: 'Inter, system-ui, sans-serif',
          padding: '32px',
        }}
      >
        <ReceiptContent
          cart={cart}
          cartTotal={cartTotal}
          form={form}
          metodoPago={metodoPago}
          selectedAccount={selectedAccount}
          comprobante={comprobante}
          date={orderDate}
        />
      </div>

      {/* Drawer / Modal */}
      <div
        className="fixed z-50 bg-background shadow-modal animate-slide-up
                   bottom-0 left-0 right-0 rounded-t-3xl
                   md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2
                   md:rounded-3xl md:w-full md:max-w-md"
        style={{ maxHeight: '92dvh' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Drag handle mobile */}
        <div className="md:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-border rounded-full" />
        </div>

        {/* Success overlay */}
        {success && (
          <div className="absolute inset-0 z-10 bg-background/97 rounded-3xl flex flex-col items-center justify-center gap-5 animate-fade-in px-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <div className="text-center">
              <h3 className="font-serif text-2xl font-bold text-primary">¡Pedido enviado!</h3>
              <p className="font-sans text-sm text-primary/55 mt-2 leading-relaxed">
                Se abrió WhatsApp con el resumen de tu pedido.
                {comprobante && (
                  <span className="block mt-1 font-medium text-primary/70">
                    Recuerda adjuntar el comprobante en el chat.
                  </span>
                )}
              </p>
            </div>

            {/* Receipt preview card */}
            <div className="w-full bg-surface border border-border rounded-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-primary/50">
                  Resumen del pedido
                </span>
                <span className="font-sans text-xs text-primary/40">{orderDate}</span>
              </div>
              <div className="px-4 py-3 flex flex-col gap-1.5">
                {cart.map(item => (
                  <div key={item.id} className="flex items-center justify-between">
                    <span className="font-sans text-sm text-primary/70">
                      {item.quantity}x {item.name} 1L
                    </span>
                    <span className="font-sans text-sm font-semibold text-primary">
                      {formatCOP(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="px-4 py-3 border-t border-border flex items-center justify-between bg-background">
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-primary/50">
                  Total
                </span>
                <span className="font-serif text-lg font-bold text-primary">
                  {formatCOP(cartTotal)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full">
              <button
                onClick={handleShareReceipt}
                disabled={downloading}
                className="relative overflow-hidden flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-sans font-bold text-sm text-white transition-all duration-150 active:scale-[0.98] disabled:opacity-50"
                style={{
                  background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                  boxShadow: '0 4px 16px rgba(37,211,102,0.4)',
                }}
              >
                <span className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine pointer-events-none" />
                {downloading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    <span>Generando imagen...</span>
                  </>
                ) : navigator.share ? (
                  <>
                    <WhatsAppIcon />
                    <span>Compartir resumen en WhatsApp</span>
                  </>
                ) : (
                  <>
                    <Download size={16} />
                    <span>Descargar resumen (PNG)</span>
                  </>
                )}
              </button>
              <button
                onClick={handleClose}
                className="w-full py-3 rounded-xl bg-surface text-primary/60 font-sans text-sm hover:bg-border transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-col overflow-hidden" style={{ maxHeight: '90dvh' }}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
            <h2 className="font-serif text-xl font-bold text-primary">Tu Pedido</h2>
            <button
              onClick={handleClose}
              className="w-8 h-8 rounded-full bg-surface hover:bg-border flex items-center justify-center transition-colors"
              aria-label="Cerrar"
            >
              <X size={16} className="text-primary/60" />
            </button>
          </div>

          {/* Scrollable body */}
          <div className="overflow-y-auto scrollbar-thin flex-1">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 px-6 gap-3">
                <span className="text-5xl">🛒</span>
                <p className="font-serif text-lg text-primary/60">Tu carrito está vacío</p>
                <button onClick={handleClose} className="btn-outline text-sm mt-2">
                  Explorar sabores
                </button>
              </div>
            ) : (
              <div className="px-6 pt-4 pb-6 flex flex-col gap-6">

                {/* Cart items */}
                <div className="flex flex-col gap-3">
                  {cart.map(item => (
                    <CartRow
                      key={item.id}
                      item={item}
                      onRemove={() => removeFromCart(item.id)}
                      onInc={() => updateQuantity(item.id, 'inc')}
                      onDec={() => updateQuantity(item.id, 'dec')}
                    />
                  ))}
                </div>

                {/* Total */}
                <div className="border-t border-border pt-4 flex items-center justify-between">
                  <span className="font-sans text-sm font-bold text-primary/50 uppercase tracking-widest">
                    Total
                  </span>
                  <span className="font-serif text-2xl font-bold text-primary">
                    {formatCOP(cartTotal)}
                  </span>
                </div>

                {/* Customer form */}
                <div className="flex flex-col gap-4">
                  <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-primary/50">
                    Datos del Cliente
                  </h3>
                  <div className="flex flex-col gap-1">
                    <input
                      type="text"
                      placeholder="Nombre Completo *"
                      value={form.nombre}
                      onChange={e => handleField('nombre', e.target.value)}
                      className={`input-field ${errors.nombre ? 'border-red-400 focus:ring-red-200' : ''}`}
                    />
                    {errors.nombre && <FieldError msg={errors.nombre} />}
                  </div>
                  <div className="flex flex-col gap-1">
                    <input
                      type="tel"
                      placeholder="Teléfono * (300 000 0000)"
                      value={form.telefono}
                      onChange={e => handleField('telefono', e.target.value)}
                      maxLength={10}
                      className={`input-field ${errors.telefono ? 'border-red-400 focus:ring-red-200' : ''}`}
                    />
                    {errors.telefono && <FieldError msg={errors.telefono} />}
                  </div>
                  <div className="flex flex-col gap-1">
                    <input
                      type="text"
                      placeholder="Dirección de Entrega * (Tu dirección o link de Google Maps)"
                      value={form.direccion}
                      onChange={e => handleField('direccion', e.target.value)}
                      className={`input-field ${errors.direccion ? 'border-red-400 focus:ring-red-200' : ''}`}
                    />
                    {errors.direccion && <FieldError msg={errors.direccion} />}
                  </div>
                </div>

                {/* Payment method */}
                <div className="flex flex-col gap-3">
                  <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-primary/50">
                    Método de Pago
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <PaymentOption
                      label="Transferencia"
                      icon={<Building2 size={20} />}
                      selected={metodoPago === 'transferencia'}
                      onClick={() => selectMetodo('transferencia')}
                    />
                    <PaymentOption
                      label="Efectivo"
                      icon={<Banknote size={20} />}
                      selected={metodoPago === 'efectivo'}
                      onClick={() => selectMetodo('efectivo')}
                    />
                  </div>
                  {errors.metodoPago && <FieldError msg={errors.metodoPago} />}

                  {/* Transfer: account selection + comprobante */}
                  {metodoPago === 'transferencia' && (
                    <div className="flex flex-col gap-3 animate-fade-in">
                      <p className="font-sans text-xs text-primary/50 font-medium">
                        Selecciona la cuenta y copia la llave:
                      </p>
                      {TRANSFER_ACCOUNTS.map(acc => (
                        <TransferAccountCard
                          key={acc.id}
                          account={acc}
                          selected={selectedAccount?.id === acc.id}
                          copied={copiedId === acc.id}
                          onSelect={() => setSelectedAccount(acc)}
                          onCopy={() => handleCopy(acc)}
                        />
                      ))}

                      {/* Comprobante upload */}
                      <div className="mt-1">
                        <p className="font-sans text-xs font-bold uppercase tracking-widest text-primary/50 mb-2">
                          Comprobante de Pago
                        </p>
                        {comprobantePreview ? (
                          <div className="relative flex items-center gap-3 bg-surface border border-border rounded-xl p-3">
                            <img
                              src={comprobantePreview}
                              alt="Comprobante"
                              className="w-14 h-14 object-cover rounded-lg border border-border flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-sans text-sm font-medium text-primary truncate">
                                {comprobante.name}
                              </p>
                              <p className="font-sans text-xs text-green-600 font-medium mt-0.5">
                                Adjunta esta imagen en el chat de WhatsApp
                              </p>
                            </div>
                            <button
                              onClick={removeComprobante}
                              className="w-7 h-7 rounded-full hover:bg-red-100 flex items-center justify-center flex-shrink-0 transition-colors"
                            >
                              <Trash2 size={13} className="text-red-400" />
                            </button>
                          </div>
                        ) : (
                          <label className="flex flex-col items-center gap-2 bg-surface border-2 border-dashed border-border rounded-xl py-4 px-4 cursor-pointer hover:border-accent/40 hover:bg-accent-light/30 transition-all">
                            <ImagePlus size={22} className="text-primary/30" />
                            <span className="font-sans text-sm text-primary/50 text-center">
                              Adjunta tu comprobante de pago
                            </span>
                            <span className="font-sans text-xs text-primary/30">
                              JPG, PNG o PDF
                            </span>
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/*,.pdf"
                              className="hidden"
                              onChange={handleComprobanteChange}
                            />
                          </label>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Efectivo info */}
                  {metodoPago === 'efectivo' && (
                    <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 animate-fade-in">
                      <span className="text-xl flex-shrink-0">💵</span>
                      <div>
                        <p className="font-sans text-sm font-semibold text-amber-800 mb-1">
                          Pago contra entrega
                        </p>
                        <p className="font-sans text-xs text-amber-700 leading-relaxed">
                          El cobro se realiza en el momento de la entrega. Coordinaremos el cambio exacto
                          y los detalles por WhatsApp.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>

          {/* WhatsApp Confirm Button */}
          {cart.length > 0 && (
            <div className="px-6 pb-6 pt-3 flex-shrink-0 border-t border-border bg-background">
              <button
                onClick={handleConfirm}
                disabled={sending}
                className="relative w-full overflow-hidden flex items-center justify-center gap-3 py-4 px-6 rounded-2xl font-sans font-bold text-white text-sm uppercase tracking-widest transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                  boxShadow: '0 4px 20px rgba(37, 211, 102, 0.45)',
                }}
              >
                <span className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shine pointer-events-none" />
                {sending ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <WhatsAppIcon />
                    <span>Confirmar y pedir por WhatsApp</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

/* ─── Receipt (captured by html2canvas) ────────────────────────────────── */

function ReceiptContent({ cart, cartTotal, form, metodoPago, selectedAccount, comprobante, date }) {
  const borderStyle = { borderTop: '1px solid #E8E0D0', marginTop: '16px', paddingTop: '16px' }

  return (
    <div style={{ color: '#2C1A11', fontSize: '14px', lineHeight: '1.6' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div style={{ fontSize: '28px', marginBottom: '4px' }}>🥛</div>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: '20px', fontWeight: '700', color: '#2C1A11' }}>
          Kéfir de Valentina
        </div>
        <div style={{ fontSize: '11px', color: '#9A7E6B', letterSpacing: '3px', textTransform: 'uppercase', marginTop: '4px' }}>
          Artesanal · Natural · Colombia
        </div>
        <div style={{ ...borderStyle, textAlign: 'center', fontSize: '12px', color: '#9A7E6B' }}>
          Resumen de Pedido · {date}
        </div>
      </div>

      {/* Products */}
      <div style={{ background: '#F7F4EB', borderRadius: '12px', padding: '16px', marginBottom: '8px' }}>
        <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: '#9A7E6B', marginBottom: '12px' }}>
          Productos
        </div>
        {cart.map(item => (
          <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <div>
              <span style={{ fontWeight: '600' }}>{item.quantity}x</span>
              {' '}{item.name} 1L
            </div>
            <div style={{ fontWeight: '700', fontFamily: 'Georgia, serif' }}>
              {formatCOP(item.price * item.quantity)}
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#C0632A', borderRadius: '12px', padding: '14px 16px', marginBottom: '16px' }}>
        <span style={{ color: 'white', fontWeight: '700', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' }}>
          Total
        </span>
        <span style={{ color: 'white', fontFamily: 'Georgia, serif', fontSize: '22px', fontWeight: '700' }}>
          {formatCOP(cartTotal)}
        </span>
      </div>

      {/* Delivery info */}
      {(form.nombre || form.telefono || form.direccion) && (
        <div style={{ background: '#F7F4EB', borderRadius: '12px', padding: '16px', marginBottom: '8px' }}>
          <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: '#9A7E6B', marginBottom: '10px' }}>
            Datos de entrega
          </div>
          {form.nombre && <Row label="Nombre" value={form.nombre} />}
          {form.telefono && <Row label="Teléfono" value={form.telefono} />}
          {form.direccion && <Row label="Dirección" value={form.direccion} />}
        </div>
      )}

      {/* Payment */}
      {metodoPago && (
        <div style={{ background: '#F7F4EB', borderRadius: '12px', padding: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase', color: '#9A7E6B', marginBottom: '10px' }}>
            Método de pago
          </div>
          {metodoPago === 'transferencia' ? (
            <>
              <Row label="Tipo" value="Transferencia bancaria" />
              {selectedAccount && <Row label="Cuenta" value={`${selectedAccount.name} — ${selectedAccount.llave}`} />}
              {comprobante && <Row label="Comprobante" value="Adjunto en WhatsApp" />}
            </>
          ) : (
            <Row label="Tipo" value="Efectivo contra entrega" />
          )}
        </div>
      )}

      {/* Footer */}
      <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '11px', color: '#C0B5A5' }}>
        Gracias por tu pedido — kefirdevalentina.com
      </div>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div style={{ display: 'flex', gap: '8px', marginBottom: '6px', fontSize: '13px' }}>
      <span style={{ color: '#9A7E6B', minWidth: '80px', flexShrink: 0 }}>{label}:</span>
      <span style={{ fontWeight: '500', wordBreak: 'break-word' }}>{value}</span>
    </div>
  )
}

/* ─── Shared sub-components ────────────────────────────────────────────── */

function CartRow({ item, onRemove, onInc, onDec }) {
  return (
    <div className="flex items-center gap-3 bg-surface rounded-xl px-3 py-3 border border-border">
      <div className="flex-1 min-w-0">
        <p className="font-sans text-sm font-semibold text-primary truncate uppercase tracking-wide">
          {item.name} 1L
        </p>
        <p className="font-sans text-xs text-primary/50">{formatCOP(item.price)} c/u</p>
      </div>
      <div className="flex items-center gap-1">
        <button onClick={onDec} className="w-7 h-7 rounded-lg bg-border hover:bg-accent/10 flex items-center justify-center transition-colors">
          <Minus size={12} className="text-primary" />
        </button>
        <span className="font-sans text-sm font-bold text-primary w-6 text-center">{item.quantity}</span>
        <button onClick={onInc} className="w-7 h-7 rounded-lg bg-border hover:bg-accent/10 flex items-center justify-center transition-colors">
          <Plus size={12} className="text-primary" />
        </button>
      </div>
      <div className="flex items-center gap-2 ml-1">
        <span className="font-serif text-sm font-bold text-primary whitespace-nowrap">
          {formatCOP(item.price * item.quantity)}
        </span>
        <button onClick={onRemove} className="w-6 h-6 rounded-full hover:bg-red-100 flex items-center justify-center transition-colors group">
          <X size={12} className="text-primary/30 group-hover:text-red-400 transition-colors" />
        </button>
      </div>
    </div>
  )
}

function PaymentOption({ label, icon, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-2 py-4 px-3 rounded-xl border-2 font-sans text-sm font-semibold transition-all duration-150 active:scale-95 ${
        selected
          ? 'border-accent bg-accent-light text-accent'
          : 'border-border bg-surface text-primary/60 hover:border-accent/40 hover:text-primary'
      }`}
    >
      <span className={selected ? 'text-accent' : 'text-primary/50'}>{icon}</span>
      {label}
    </button>
  )
}

function TransferAccountCard({ account, selected, copied, onSelect, onCopy }) {
  return (
    <div
      onClick={onSelect}
      className="flex items-center gap-3 rounded-xl border-2 px-4 py-3 cursor-pointer transition-all duration-150 active:scale-[0.98]"
      style={{
        borderColor: selected ? account.logoColor : '#E8E0D0',
        backgroundColor: selected ? account.bg : '#FDFBF7',
      }}
    >
      <span className="text-xl flex-shrink-0">{account.emoji}</span>
      <div className="flex-1 min-w-0">
        <p className="font-sans text-sm font-bold text-primary">{account.name}</p>
        <p className="font-sans text-xs text-primary/50">{account.tipo}</p>
        <p className="font-sans text-sm font-mono font-semibold mt-0.5 truncate" style={{ color: account.logoColor }}>
          {account.llave}
        </p>
      </div>
      <button
        onClick={e => { e.stopPropagation(); onCopy() }}
        className="flex-shrink-0 flex items-center gap-1 text-xs font-sans font-semibold px-3 py-1.5 rounded-lg transition-all duration-150"
        style={{
          backgroundColor: copied ? '#D1FAE5' : account.bg,
          color: copied ? '#059669' : account.logoColor,
          border: `1px solid ${copied ? '#6EE7B7' : account.border}`,
        }}
      >
        {copied ? <Check size={12} /> : <Copy size={12} />}
        {copied ? 'Copiado' : 'Copiar'}
      </button>
    </div>
  )
}

function FieldError({ msg }) {
  return <p className="font-sans text-xs text-red-500 pl-1">{msg}</p>
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white flex-shrink-0" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}
