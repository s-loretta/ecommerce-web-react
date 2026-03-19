import { useState } from 'react'
import Navbar from './components/Navbar'
import './index.css'
import Homepage from './components/Homepage'
import ProductPage from './components/ProductPage'
import Inscription from './components/inscription'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Connexion from './components/Connexion'



function App() {
  

  return (
    <BrowserRouter>
    <Navbar/>
    <div> 
      <Routes>
          <Route path='/' element={<Homepage/>}></Route>
          <Route path='/produits' element={<ProductPage/>}></Route>
          <Route path='/inscription' element={<Inscription/>}> </Route>
          <Route path='/connexion' element={<Connexion/>}> </Route>

      </Routes>
      
      </div>
     </BrowserRouter>
   
  )
}

export default App
