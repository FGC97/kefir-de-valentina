import { createContext, useContext, useReducer, useCallback } from 'react'

const CartContext = createContext(null)

const initialState = { cart: [] }

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.cart.find(i => i.id === action.product.id)
      if (exists) {
        return {
          cart: state.cart.map(i =>
            i.id === action.product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        }
      }
      return {
        cart: [...state.cart, { ...action.product, quantity: 1, size: '1 Litro' }],
      }
    }
    case 'REMOVE':
      return { cart: state.cart.filter(i => i.id !== action.id) }
    case 'UPDATE_QTY': {
      return {
        cart: state.cart
          .map(i => {
            if (i.id !== action.id) return i
            const next = action.action === 'inc' ? i.quantity + 1 : i.quantity - 1
            return { ...i, quantity: next }
          })
          .filter(i => i.quantity > 0),
      }
    }
    case 'CLEAR':
      return { cart: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const addToCart = useCallback(
    product => dispatch({ type: 'ADD', product }),
    []
  )
  const removeFromCart = useCallback(
    id => dispatch({ type: 'REMOVE', id }),
    []
  )
  const updateQuantity = useCallback(
    (id, action) => dispatch({ type: 'UPDATE_QTY', id, action }),
    []
  )
  const clearCart = useCallback(() => dispatch({ type: 'CLEAR' }), [])

  const cartTotal = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        cartTotal,
        cartCount,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
