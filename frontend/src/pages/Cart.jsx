import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Cart(){
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')||'[]'))
  const navigate = useNavigate()

  function remove(idx){
    const copy = [...cart]
    copy.splice(idx,1)
    setCart(copy)
    localStorage.setItem('cart', JSON.stringify(copy))
  }

  function checkout(){
    const token = localStorage.getItem('token')
    if (!token) return navigate('/login')
    const items = cart.map(c=>({ productId: c.productId, qty: c.qty, price: c.price }))
    const totalAmount = items.reduce((s,i)=>s + i.qty * i.price, 0)
    axios.post(import.meta.env.VITE_API_URL + '/orders', { items, totalAmount }, { headers: { Authorization: 'Bearer '+token } })
      .then(res=>{
        localStorage.removeItem('cart')
        navigate('/')
      }).catch(err=>console.error(err))
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <div className="space-y-4">
        {cart.map((c,idx)=> (
          <div key={c.productId} className="bg-white p-4 rounded shadow flex justify-between">
            <div>
              <div className="font-semibold">{c.name}</div>
              <div className="text-sm text-gray-600">Qty: {c.qty}</div>
            </div>
            <div className="text-right">
              <div className="font-bold">${c.price * c.qty}</div>
              <button onClick={()=>remove(idx)} className="text-sm text-red-600 mt-2">Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <button onClick={checkout} className="bg-green-600 text-white px-4 py-2 rounded">Checkout</button>
      </div>
    </div>
  )
}
