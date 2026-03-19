import React from 'react'
import { Link } from 'react-router-dom'


const Homepage = () => {
  return (
    <div className='home -z-10 flex flex-col items-center justify-center'>
      <h2 className='pl-4 text-4xl title  absolute left-5 top-50'>ORA VISION : <br /> L'ADN DE LA PERFORMANCE</h2>
  <Link to="/produits" className="mt-20">
        <button className='bg-white text-black font-medium py-3 px-8 rounded-full border-none shadow-lg hover:bg-gray-200 transition-all duration-300 ease-in-out transform hover:scale-105 cursor-pointer'>
          Découvrez notre collection
        </button>
      </Link></div>
    
  )
}

export default Homepage