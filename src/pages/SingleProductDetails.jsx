import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Spinner from 'react-bootstrap/Spinner';
import { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../features/cartSlice';



function SingleProductDetails({details}) {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const {loading, errorMessage} = useSelector(state => state.cartReducer)

function handleAddToCart() {
    dispatch(
      addToCart({
        id: details.id,
        title: details.title,
        price: details.price,
        image: details.image,
        quantity: 1,
      })
    ).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        navigate("/cart")
      }
    })
  }


  return (
    <Card className='col-lg-9 col-md-4 col-sm-6 m-auto my-5 accordion-body rounded-0 bg-success-subtle border-0 text-success shadow'>
      <Card.Body>
        <Card.Title>{details.title}</Card.Title>
      <Card.Img variant="top" src={details.image} className='w-20 h-10 rounded-0' />
      <Card.Text>{details.description}</Card.Text>
      <Card.Text>{details.size}</Card.Text>
      <Card.Text>{details.price}</Card.Text>
        <Button className='m-3 rounded-0' variant="success" onClick={handleAddToCart}>{loading ? <Spinner></Spinner> : "Add Cart"}</Button>
        {errorMessage && <p className="text-danger">{errorMessage}</p>}
      </Card.Body>
    </Card>
  )
}

export default SingleProductDetails