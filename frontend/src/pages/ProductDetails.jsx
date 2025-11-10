import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'

export default function ProductDetails(){
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const navigate = useNavigate()

  useEffect(()=>{
    axios.get(import.meta.env.VITE_API_URL + '/products/' + id)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err))
  },[id])

  if (!product) return <div>Loading...</div>

  function addToCart(){
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const exist = cart.find(i=>i.productId === product._id)
    if (exist) exist.qty += 1
    else cart.push({ productId: product._id, name: product.name, price: product.price, qty: 1 })
    localStorage.setItem('cart', JSON.stringify(cart))
    navigate('/cart')
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <img src={product.image || 'https://via.placeholder.com/400'} alt="" className="w-full object-cover" />
        </div>
        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-gray-600">{product.brand} • {product.category}</p>
          <p className="mt-4">{product.description}</p>
          <p className="font-bold text-xl mt-4">${product.price}</p>
          <button onClick={addToCart} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Add to cart</button>
        </div>
      </div>
    </div>
  )
}
