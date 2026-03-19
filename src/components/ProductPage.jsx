
import Slider from './Slider'
import CardProduct from './CardProduct'
import { useEffect, useState } from 'react'

const ProductPage = () => {
const [produits, setProduits] = useState([])
const [loading, setLoading] = useState(true)
useEffect(() => {
  const fetchdata = async() => {
    try {
      const res = await fetch('http://localhost:3000/api/products')
      const json = await res.json()
      setProduits(json)
    } catch (error) {
      console.error("Erreur lors du fetch :", error);
    } finally {
        setLoading(false)}
  } 
  fetchdata()
},[])
  return (
    <div>
        <Slider/>
        <h2 className='title text-center'>Nos Nouveautés</h2>
        
          
           { !loading && produits.length > 0 && <div className='flex gap-8 content-center justify-center'> <CardProduct product={produits[0]} /> 
            <CardProduct product={produits[1]} />  <CardProduct product={produits[2]} /> </div>}
            <h2 className='title text-center'>Nos produits</h2>
          
        </div>
    
  )
}

export default ProductPage