
import React from 'react'
import '../App.css'
import LikeButton from '../LikeButton'

function ProductCard({image= "https://via.placeholder.com/150", name='Unknown Product', price=100, description='No description available.' }) {
  return (
    <div className="product-card">
    <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>{description}</p>
      <p className="price">
        ${price.toLocaleString()}
      </p>
      <LikeButton />
    </div>
  )
}

export default ProductCard
