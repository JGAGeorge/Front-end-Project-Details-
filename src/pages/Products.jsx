import React from 'react'
import Card from 'react-bootstrap/Card'; 
import Button from 'react-bootstrap/Button'; 
import { useNavigate } from 'react-router-dom';

function Products({ item }) {
  const navigate = useNavigate()

  if (!item) return null

  return (
    <Card className='col-lg-3 col-md-4 col-sm-6 m-auto p-2 my-5 rounded-0 bg-success-subtle border-0 text-success shadow'>
      <Card.Img
        variant="top"
        src={item.image}
        className='img-fluid rounded-0'
      />

      <Card.Body>
        <Card.Title>{item.title}</Card.Title>

        <Button
          onClick={() => navigate(`/productdetails/${item.id}`)}
          className="bg-success rounded-0 border-0"
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  )
}

export default Products
