import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Spinner from 'react-bootstrap/Spinner'
import Alert from 'react-bootstrap/Alert'
import Products from './Products'
import Card from 'react-bootstrap/Card'; 
import SingleProductDetails from './SingleProductDetails'


function ProductDetails() {
  const { productID } = useParams()
  // const productID = params.productID
  // const { productID } = params 
  const [ product, setProduct ] = useState([])
  const [ loading, setLoading ] = useState(false)
  const [ erorrMessage, setErrorMessage ] = useState("")

  useEffect(()=>{
    fetchProduct()
  },[productID])

  async function fetchProduct() {
    setErrorMessage("")
    try{
      setLoading(true)
      console.log(productID)
      const response = await axios.get("http://localhost:3000/products/" + productID)
      setLoading(false)
      setProduct(response.data)
    }catch(error){

      setErrorMessage(error.Message)
    }
  }
  return (
    <div className='row gap-1'>
      {
        loading ? <Spinner></Spinner> : erorrMessage != "" ? <Alert variant='danger'>{erorrMessage}</Alert>
        : <SingleProductDetails  details={product}/>
      }
    </div>
  )
}

export default ProductDetails