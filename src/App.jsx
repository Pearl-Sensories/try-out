import React from 'react'
import Home from './pages/Home'
import ShopAll from './pages/ShopAll'
import { BrowserRouter, Route, Routes } from 'react-router';


function App() {
  return (
      <BrowserRouter>
    <Routes>
      <Route path="/"element={<Home />} />
      <Route path="/shop" element={<ShopAll />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App;