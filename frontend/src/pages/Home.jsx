import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

export default function Home(){
  const [products, setProducts] = useState([])
  useEffect(()=>{
    axios.get(import.meta.env.VITE_API_URL + '/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
  },[])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Featured Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(p=> (
          <div key={p._id} className="bg-white p-4 rounded shadow">
            <img src={p.image || 'https://via.placeholder.com/300'} alt="" className="h-40 w-full object-cover mb-2" />
            <h2 className="font-semibold">{p.name}</h2>
            <p className="text-sm text-gray-600">{p.brand} • {p.category}</p>
            <p className="font-bold mt-2">${p.price}</p>
            <Link to={`/products/${p._id}`} className="inline-block mt-2 text-blue-600">View</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
