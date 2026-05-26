import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PizzaMenu from './components/pizzaMenu'
import PopularPizzas from './components/popularPizzax'
import CartModal from './components/CartModal'
import Event from './components/Event'
import AboutUs from './components/aboutUs'
import Footer from './components/Footer'

const CART_KEY = 'pizza_cart'

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  function addToCart({ name, size, qty, unitPrice }) {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.name === name && i.size === size)
      if (idx !== -1) {
        const updated = [...prev]
        updated[idx] = {
          ...updated[idx],
          qty: updated[idx].qty + qty,
          total: +((updated[idx].qty + qty) * unitPrice).toFixed(2),
        }
        return updated
      }
      return [...prev, { name, size, qty, unitPrice, total: +(qty * unitPrice).toFixed(2) }]
    })
  }

  function removeFromCart(index) {
    setCart((prev) => prev.filter((_, i) => i !== index))
  }

  function clearCart() {
    setCart([])
  }

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0)

  return (
    <>
    <header>
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <Hero onOrderClick={() => setCartOpen(true)} />
    </header>
    <main>
      <PizzaMenu onAdd={addToCart} />
      <PopularPizzas onAdd={addToCart} />
      <CartModal
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onClear={clearCart}
      />
      <Event/>
      <AboutUs/>
    </main>
      <footer>
        <Footer/>
      </footer>
    </>
  )
}

export default App