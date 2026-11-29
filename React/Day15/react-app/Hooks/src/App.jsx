
import React from 'react'
import ProductCard from './Components/ProductCard'
import './App.css'
import Timer from './Timer'
import Product from'./Components/Product'
import AppRoutes from './AppRoutes'
import Header from './Header'

function App() {
  return (
    <div className="App">
      <h1>ALL IN ONE Store</h1>

      <div className="products-container">
        {/* <ProductCard
          name="Asus Zenbook 14"
          price={130000}
          description="A high-performance laptop for gaming and productivity."
        />

        <ProductCard
          name="Lenovo ThinkPad X1 Carbon"
          price={90000}
          description="A high-performance laptop for daily use and business."
        /> */}
        {/* <Product /> */}
        {/* <Header /> */}
        <AppRoutes />
      </div>
    </div>
  )
}

export default App
