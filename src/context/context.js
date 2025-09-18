import {  createContext, useContext, useEffect, useState } from "react";
import { api } from "../ulits/api";
import { useNavigate } from "react-router-dom";



const Mycontext  = createContext(null);


export const  ContextPrivider =  ({children}) =>{
    const [isLogin , setIsLogin] = useState(false)
    const [ posts , setPosts] = useState([])
    const navigate = useNavigate()


    useEffect(() =>{
        const token = localStorage.getItem("token")
        if(token){
            setIsLogin(true)
        }
    },[])
    
    const signup = async function (data){
        try{
            const response = await api.post('/auth/signup' ,  data)
            console.log(response.data)
            return response.data;
        }
        catch(error){
            console.log(error)
        }
    }
    const login = async function (data){
        try{
            const response = await api.post("/auth/login" ,data)            
            const token = response.data.token 
            localStorage.setItem("token" , token)
            return response.data;

        }
        catch(error){
            console.log(error)
        }
    }
    const logout  = () =>{
        localStorage.removeItem('token')
        setIsLogin(false)
        navigate('/login')

    }
    const addpost = async function (data){
        try{
            const token  = localStorage.getItem('token')
            const response = await api.post('/post/addpost' , data ,{
                headers:{
                    "Content-Type":  'multipart/form-data',
                    Authorization:  `Beare ${token}`
                }
            })
            console.log(response)

        }
        catch(error){
            console.log(error)
        }
    }
    const getpost = async function (){
        try{
            const token  = localStorage.getItem('token')
            const response = await api.get('post/getpost'  ,{
                headers:{                    
                    Authorization:  `Beare ${token}`
                }
            })
            setPosts(response.data.posts)
            console.log(response)

        }
        catch(error){
            console.log(error)
        }
    }

    return(
        <Mycontext.Provider value={{signup , login , logout , isLogin , addpost , getpost  , posts}} >
            {children}
        </Mycontext.Provider>
    )
}


export const UseMycontext = () => useContext(Mycontext)


