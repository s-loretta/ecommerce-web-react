
import logo from '../assets/logo-ora-vision.png'
import panier from '../assets/panier.png'
import compte from '../assets/icone-compte.png'
import { Link } from 'react-router-dom'
import { useState } from 'react'

const Navbar = () => {

  const [isOpen,setIsOpen] = useState(false)
  return (
    <nav className=' fixed top-0 z-50 w-full p-4 flex items-center justify-between'> 
      <div className='flex items-center'>
      <Link to="/">  <img src={logo} alt="Ora Vision Logo" className="h-15 w-auto" /></Link>
      </div>
      <div className='text-center justify-center'>
        <div className='flex justify-center'>
        <ul className='text-white flex gap-10 font-light tracking-widest uppercase text-sm'>
        <Link to="/brand">  <li className="hover:text-gray-400 cursor-pointer transition-colors">Brand</li></Link>
        <Link to="/vision">  <li className="hover:text-gray-400 cursor-pointer transition-colors">Vision</li></Link>
         <Link to="/produits"> <li className="hover:text-gray-400 cursor-pointer transition-colors">Produits</li></Link>
        <Link to="/labs">  <li className="hover:text-gray-400 cursor-pointer transition-colors">Labs</li></Link>
          <Link to="/contact">  <li className="hover:text-gray-400 cursor-pointer transition-colors">Contact</li></Link>
       
        </ul>
      </div>
      
      </div>
      <div className='flex'>
       <Link to='/panier'> <img src={panier} alt="" className='w-18'/></Link>
       <div className='flex-col '>
     <button onClick={() => setIsOpen(!isOpen)}> <img src={compte} alt="" className='w-16 cursor-pointer' /> </button>
     {isOpen && (
          <ul className=" flex flex-col  text-white backdrop-blur-[12px] bg-white/5 border border-white/15 rounded-2xl justify-center items-center absolute p-2 right-2 cursor-pointer">
         <Link to='/inscription'><li className='cursor-pointer hover:text-blue-400 transition border-b w-full text-center  border-white/15' onClick={() => setIsOpen(false)}> Inscription</li></Link>
         <Link to='/connexion'> <li className='cursor-pointer hover:text-blue-400 transition border-b w-full text-center  border-white/15'onClick={() => setIsOpen(false)}>Connexion</li></Link>
        </ul>
         )}
         </div>
      </div>
      
    </nav>
  )
}

export default Navbar