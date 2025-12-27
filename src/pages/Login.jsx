import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useDispatch } from 'react-redux';
import { login } from '../features/userSlice';
import { useSelector } from 'react-redux';
import Logout from './Logout';


function Login() {
  const [ username, setUserame ] = useState("")
  const [ password, setPassword ] = useState("")

  const user = useSelector((state) => state.userReducer.user)
  

  const dispatch = useDispatch()

  function handleSubmit(e){
    e.preventDefault()
    dispatch(login({
      name: username,
      password: password,
      login: true,
    }))
  }
  return (
    <div>
      {
        user ? <Logout></Logout> : 
    <Form className='d-flex flex-column align-items-center p-5 gap-4' onSubmit={handleSubmit}>
      <h1 className='text-success'>Login</h1>
      <Form.Control className='w-25 text-center p-3 rounded-0 outline-0 border-0 bg-success-subtle' type="name" placeholder='Username' value={username} onChange={(e)=> setUserame(e.target.value)} />
      <Form.Control className='w-25 text-center p-3 rounded-0 outline-0 border-0 bg-success-subtle' type="password" placeholder='Password' value={password} onChange={(e)=> setPassword(e.target.value)} />
      <Button className='w-25 p-3 rounded-0 outline-0 border-0 bg-success'>Login</Button>
    </Form>
      }
    </div>
  )
}

export default Login