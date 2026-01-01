import React, { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import { useSelector } from 'react-redux'
import { increment, reset } from '../features/cartSlice'
import { decrement } from '../features/cartSlice'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Cart() {
  const {user} = useSelector(state => state.loginReducer)
const { count } = useSelector(state => state.cartReducer)

  const dispatch = useDispatch()
  const navigate = useNavigate()

  function handleIncrement(){
    dispatch(increment())
  }

  function handleDcrement(){
    dispatch(decrement())
  }
  
  function handleReset(){
    dispatch(reset())
  }

  useEffect(()=>{
    if(!user.name){
      navigate("/login")
    }
  })
  return (
    <div className='p-5'>
      {count}
      <br></br>
      <Button className='w-25 p-3 m-3 rounded-0 outline-0 border-0 bg-success' onClick={handleIncrement}>+</Button>
      <Button className='w-25 p-3 m-3 rounded-0 outline-0 border-0 bg-success' onClick={handleDcrement}>-</Button>
      <Button className='w-25 p-3 m-3 rounded-0 outline-0 border-0 bg-success' onClick={handleReset}>Resest</Button>
    </div>
  )
}

export default Cart