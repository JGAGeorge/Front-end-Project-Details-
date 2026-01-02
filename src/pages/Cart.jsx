import React, { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Row, Col } from "react-bootstrap";
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement, remove } from '../features/cartSlice'
import { useNavigate } from 'react-router-dom'

function Cart() {

  const {user} = useSelector(state => state.loginReducer)
  const {items, cartMessage} = useSelector(state => state.cartReducer)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(()=>{
    if(!user.name){
      navigate("/login")
    }
  }, [user,navigate])

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <div className='p-5'>
      {
        items.length === 0 ? (<p className="p-5 m-5 text-success text-center fw-bold">{cartMessage || "Cart is empty"}</p>) :
        items.map((item) => 
        <Card key={item.id} className='col-lg-9 col-md-4 col-sm-6 size-5 m-auto my-5 accordion-body rounded-0 bg-success-subtle border-0 text-success shadow'>
          <Card.Body>
            <Row className="align-items-center gy-3">
              <Col xs={4} md={2}>
                 <img src={item.image} alt={item.title} className="img-fluid rounded" />
              </Col>
          
              <Col xs={8} md={4}>
                 <h6 className="fw-bold mb-1">{item.title}</h6>
                 <span className="text-muted">{item.price}</span>
              </Col>
          
              <Col xs={6} md={3} className="text-center">
                <div className="d-flex justify-content-center align-items-center gap-4">
                  <Button size="sm" variant="outline-success rounded-0" onClick={() => dispatch(decrement(item.id))} >−</Button>

                   <span className="fw-bold">{item.quantity}</span>

                   <Button size="sm" variant="outline-success rounded-0" onClick={() => dispatch(increment(item.id))} >+</Button>
                </div>
              </Col>
          
              <Col xs={6} md={3} className="text-center">
                <Button size="sm" variant="outline-success rounded-0" onClick={() => dispatch(remove(item.id))} >Remove</Button>
              </Col>
            </Row>
          </Card.Body>
        </Card>
        )
      }
    </div>
  )
}

export default Cart