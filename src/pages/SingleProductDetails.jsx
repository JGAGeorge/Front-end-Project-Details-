import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function SingleProductDetails({details}) {
  return (
    <Card className='col-lg-9 col-md-4 col-sm-6 m-auto my-5 accordion-body rounded-0 bg-success-subtle border-0 text-success shadow'>
      <Card.Body>
        <Card.Title>{details.title}</Card.Title>
      <Card.Img variant="top" src={details.image} className='w-20 h-10 rounded-0' />
      <Card.Text>{details.description}</Card.Text>
      <Card.Text>{details.size}</Card.Text>
      <Card.Text>{details.price}</Card.Text>
        <Button className='m-3 rounded-0' variant="success">Add Cart</Button>
      </Card.Body>
    </Card>
  )
}

export default SingleProductDetails