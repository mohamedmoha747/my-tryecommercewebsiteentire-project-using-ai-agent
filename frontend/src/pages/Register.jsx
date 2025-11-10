import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function submit(e){
    e.preventDefault()
    axios.post(import.meta.env.VITE_API_URL + '/auth/register', { name, email, password })
      .then(res=>{
        alert('Registered. Please login')
        navigate('/login')
      }).catch(err=>alert(err.response?.data?.message || 'Registration failed'))
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-xl font-bold mb-4">Register</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full p-2 border rounded" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full p-2 border rounded" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="flex justify-end">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Register</button>
        </div>
      </form>
    </div>
  )
}
