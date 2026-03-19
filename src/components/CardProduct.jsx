import React from 'react'
import veste from '../../public/veste_1.png'

const CardProduct = ({ product }) => {
  return (
    <div className='w-80  bg-[#fff6f6]  rounded-2xl mt-10 text-black pb-10 '>
      <div className=' rounded-2xl flex flex-col items-center justify-center  '>
        <img src={product.image_url} alt="" className=' rounded-2xl w-9/10 mt-4 h-80 overflow-hidden object-cover object-top' />
        
        </div>
        <div className='flex justify-between mx-4 pt-4'>
        <h3 className=' text-md '>{product.name}</h3>
        <h3 className='text'>{product.price}$</h3>
        </div>
        <p className='text-xs w-9/10 ml-4'>{product.type} </p>
    </div>
  )
}

export default CardProduct