import { Route, Routes } from 'react-router-dom';
import './App.css';
import FaqList from './components/layout/FaqList';
import CustomerEnquiry from './components/layout/CustomerEnquiry';
import Footer from './components/layout/Footer';
import Feedback from './components/layout/Feedback';
import Navbar from './components/layout/Navbar';
import Products from './components/layout/Products';
import About from './components/layout/About';
import Home from './components/layout/Home';






function App() {
  return (
    <>
    <Navbar/>
    <Home/>
    <Products/>
    <About/>
    <Feedback/>
    <FaqList/>    
    <CustomerEnquiry/>
    <Footer/>
    
    
   

   
    {/* <Navbar/>
    <Addpost/>
    
    <Routes>
      <Route  path='/about' element={<About/>} />
      <Route  path='/content' element={<Content/>} />
      <Route  path='/home' element={<Home/>} />
    </Routes> */}
    {/* <Routes>
      <Route path='/login'  element={<Login/>} />
      <Route path='/signup' element={<Signup/>} />
      
      <Route element={<ProtactRoutes/>} >

        <Route path='/home' element={<Home/>} />
        <Route path='/addpost' element={<Addpost/>}/>
        <Route path='/getpost' element={<Getpost/>}/>
      </Route>
      
    </Routes> */}
 
    </>
  );
}

export default App;
