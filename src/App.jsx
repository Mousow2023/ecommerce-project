import { Routes, Route } from 'react-router'
import HomePage from './pages/HomePage'
import './App.css'

function App() {

  return (
    <Routes>
      <Route index element={<HomePage />} /> {/* "index" is same as " 'path='/' " */}
      <Route path='checkout' element={<div>Test checkout</div>} />
    </Routes>
    
  )
}

export default App
