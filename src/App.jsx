import Footer from "./Common/Footer"
import Header from "./Common/Header"
import About from "./Pages/about"
import Contact from "./Pages/contact"
import Home from "./Pages/Home"
import Shop from "./Pages/shop"
import{BrowserRouter,Route,Routes } from "react-router-dom";
import Shopsingle from "./Pages/Shopsingle"



function App() {
  

  return (
    <>
    <BrowserRouter>
     <Header/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/shop" element={<Shop/>}/>
      <Route path="/contact" element={<Contact/>}/>
      
      
      
    </Routes>
    <Footer/>
    </BrowserRouter>
   
    
    </>
  )
}

export default App
