import React, { useEffect } from 'react'
import Card from 'react-bootstrap/Card'; 
import Button from 'react-bootstrap/Button'; 
import Spinner from 'react-bootstrap/esm/Spinner';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function Products({item}) {
  const {user} = useSelector(state => state.loginReducer)
  const navigate = useNavigate()
  function handleNavigation(id){
    navigate("/productdetails/" + id)
  }

  useEffect(()=>{
    if(!user.name){
      navigate("/login")
    }
  },[user])
  return (
    <Card className='col-lg-3 col-md-4 col-sm-6 m-auto my-5 accordion-body rounded-0 bg-success-subtle border-0 text-success shadow'>
      <Card.Img variant="top" src={item.image} className='w-20 h-10 rounded-0' />
      <Card.Body>
        <Card.Title>{item.title}</Card.Title>
        <Button onClick={()=>handleNavigation(item.id)} className="bg-success rounded-0 outline-0 border-0">View Details</Button>
      </Card.Body>
    </Card>
  )
}

export default Products