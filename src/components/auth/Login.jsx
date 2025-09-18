import React, { useState } from "react";
import { UseMycontext } from "../../context/context";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = UseMycontext();
  const [formdata, setFormdata] = useState({ email: "", password: "" });
    const [ message , setMessage]  = useState("")
    const [ bar , setBar] = useState(false)

    const navigate = useNavigate()

   const handleSubmit = async (e) =>{
    e.preventDefault()

    try{
      const res =  await login(formdata)
      setBar(true)
      setMessage(res.message)
      setTimeout(() => {
        setMessage("")
        setBar(false)
        setFormdata({name:"" , email:"" , password:""})     
        navigate("/home")   
      }, 2000);
    }
    catch(error){
      console.log(error)
      setMessage(error.message)
      setBar(true)
    }
  }
  return (
  <section className="h-screen flex items-center justify-center bg-gray-100 relative">
  {/* Message Notification */}
  {message && (
    <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white text-gray-800 shadow-xl py-3 px-6 rounded-lg border border-gray-200 w-fit text-center">
      <p>{message}</p>
      {bar && (
        <span className="block mt-2 h-1 w-full bg-blue-500 rounded-lg  animate-bar"></span>
      )} 
    </div>
   )}

  {/* Signup Form */}
  <form
    onSubmit={handleSubmit}
    className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-6"
  >
    <h2 className="text-2xl font-semibold text-center text-gray-800">Sign Up</h2>

    <input
      type="email"
      placeholder="Enter your email"
      value={formdata.email}
      onChange={(e) => setFormdata({ ...formdata, email: e.target.value })}
      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      required
    />

    <input
      type="password"
      placeholder="Enter your password"
      value={formdata.password}
      onChange={(e) => setFormdata({ ...formdata, password: e.target.value })}
      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      required
    />
    i have no accound<Link to='/signup'>Signup</Link>
    

    <input
      type="submit"
      value="Sign Up"
      className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
    />
  </form>
</section>

  );
};

export default Login;
