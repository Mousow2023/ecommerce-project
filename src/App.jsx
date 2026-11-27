import axios from 'axios'
import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import OrdersPage from './pages/OrdersPage'
import CheckoutPage from './pages/CheckoutPage'
import TrackingPage from './pages/TrackingPage'
import './App.css'

function App() {
  const [cart, setCart] = useState([])

  useEffect(() => {
    axios.get('/api/cart-items?expand=product') // query parameter to include product infos
      .then(response => {
        setCart(response.data)
      })
  }, [])

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} />} /> {/* "index" is same as " 'path='/' " */}
      <Route path='checkout' element={<CheckoutPage cart={cart} />} />
      <Route path='orders' element={<OrdersPage cart={cart} />} />
      <Route path='tracking' element={<TrackingPage />} />
    </Routes>
    
  )
}

export default App
