
import { useState, useEffect } from 'react'

function Home() {

  const BACKEND_API=import.meta.env.VITE_BACKEND_API
useEffect(() => {
  async function apicall(){
  let response=await fetch(`${BACKEND_API}/products`)
  let result=await response.json()
  setproduct(result)
  return;
}
  

  return () => {
    
  }
}, [BACKEND_API])

const [product, setproduct] = useState([])
async function apicall(){
  let response=await fetch('https://ecommerce-backend-zd7z.onrender.com/products')
  let result=await response.json()
  setproduct(result)
  return;
}
apicall()

  return (
    <>
    <div style={{display:'flex',flexWrap:'wrap',justifyContent:'space-evenly',gap:'20px'}}>
      {product.map(function(p){
        return <div style={{border:'1px solid black'}}>
          <img height={250} width={250} src={p.image} alt=""/>
          <p>{p.title.slice(0,9)}</p>
        
          <p>{p.price}</p>
          </div>

      })}

    </div>
    
    </> 
    
  )
}

export default Home