import React from 'react'
import ProductCard from './ProductCard'
import { useEffect,useState } from 'react'

function Product() {
  const [products, setProducts] = useState([])
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://dummyjson.com/products"); //stroed in bits and cannot be used directly
      const data = await res.json(); // so we need to convert it into json format
      console.log(data.products); // to see the data in console
      setProducts(data.products); // to set the data in products state
    }
    fetchData();
  },[])
  return (
    <>
      {
        products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.thumbnail}
            name={product.title}
            price={product.price}
            description={product.description}
          />
        ))
      }
    </>
  )
}

export default Product