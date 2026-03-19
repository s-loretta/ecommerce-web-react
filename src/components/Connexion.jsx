import React from 'react'

const Connexion = () => {
  return (
    <div>
      <div className='text-white items-center justify-center flex content-center min-h-screen w-full '>
        
    <div className='bg-white mt-10 h-130 w-120 flex-col justify-center rounded-2xl content-center'>
    <h1 className='title text-black mt-5 text-center '> Connectez-vous a votre compte</h1>
    <div  >
    <form  >
        
        <div className='mt-10 ml-10'>
            <label className='text-black'> Email </label>
            <br />
            <input type="email" className=' border border-black rounded-2xl w-9/10 h-8 text-black p-2' />
        </div>
        <div className='mt-10 ml-10'>
            <label className='text-black'> Mot de passe </label>
            <br />
            <input type="text" className=' border border-black rounded-2xl w-9/10 h-8 text-black p-2' />
        </div>
        
        <div className='flex items-center justify-center'>
          <button className='bg-black p-4 rounded-2xl mt-5 '>Connectez-vous</button>
        </div>
    </form>
    </div>
    </div>
    </div>


    </div>
  )
}

export default Connexion