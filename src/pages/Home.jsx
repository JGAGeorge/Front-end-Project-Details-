import React, { useEffect, useState } from 'react'
import Spinner from 'react-bootstrap/Spinner'
import Alert from 'react-bootstrap/Alert'
import Products from './Products'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const {user} = useSelector(state => state.loginReducer)
  const navigate = useNavigate()

  useEffect(()=>{
    if(!user.name){
      navigate("/login")
    }
  })

  async function fetchData() {

    setErrorMessage("")
    try{
      setLoading(true)
      const response = await fetch("http://localhost:3000/products")
      const data = await response.json()
      setProducts(data)
    }catch{
      setErrorMessage("Faild to load data")
    }
    setLoading(false)
  }

  useEffect(()=>{
    fetchData()
  },[])


  return (
    <div className='row gap-1'>
      {
        loading ? <Spinner animation="grow" variant="success" /> : errorMessage != "" ? <Alert variant='danger'>{errorMessage}</Alert> 
        : products.map((product) => <Products key={product.id} item={product} />) 
      }
    </div>
  )
}

export default Home