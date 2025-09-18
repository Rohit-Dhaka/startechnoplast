import React, { useState } from 'react'
import { UseMycontext } from '../../context/context'
import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {
  const {signup} = UseMycontext()
  const [formdata , setFormdata] = useState({name:"" , email:"" , password:""})
  const [ message , setMessage]  = useState("")
  const [ bar , setBar] = useState(false)
  const  navigate = useNavigate()

  const handleSubmit = async (e) =>{
    e.preventDefault()

    try{
      const res =  await signup(formdata)
      setBar(true)
      setMessage(res.message)

      setTimeout(() => {
        setMessage("")
        setBar(false)
        setFormdata({name:"" , email:"" , password:""})   
        navigate('/login')     
      }, 2000);
    }
    catch(error){
      console.log(error)
      setMessage(error.message)
      setBar(true)
    }
  }
  return (
    <section className="relative h-screen bg-gray-100 flex items-center justify-center px-4">
  {/* Message Banner */}
  {message && (
    <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white shadow-xl py-3 px-6 rounded-lg border border-gray-300 text-gray-800 text-center">
      <p>{message}</p>
      {bar && (
        <span className="mt-2 block w-full h-1 bg-blue-500 rounded-lg animate-bar"></span>
      )}
    </div>
  )}

  {/* Signup Form */}
  <form
    onSubmit={handleSubmit}
    className="w-full max-w-md bg-white p-8 rounded-lg shadow-md space-y-6"
  >
    <h2 className="text-2xl font-bold text-center text-gray-800">Sign Up</h2>

    {/* Name */}
    <input
      type="text"
      placeholder="Enter your name"
      value={formdata.name}
      onChange={(e) =>
        setFormdata({ ...formdata, name: e.target.value })
      }
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      required
    />

    {/* Email */}
    <input
      type="email"
      placeholder="Enter your email"
      value={formdata.email}
      onChange={(e) =>
        setFormdata({ ...formdata, email: e.target.value })
      }
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      required
    />

    {/* Password */}
    <input
      type="password"
      placeholder="Enter your password"
      value={formdata.password}
      onChange={(e) =>
        setFormdata({ ...formdata, password: e.target.value })
      }
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      required
    />
    i have a accound<Link to='/login'>Login</Link>
    {/* Submit Button */}
    <input
      type="submit"
      value="Sign Up"
      className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
    />
  </form>
</section>

  )
}

export default Signup