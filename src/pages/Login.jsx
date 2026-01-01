import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/esm/Spinner';
import Alert from 'react-bootstrap/esm/Alert';
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../features/loginSlice';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [ username, setUserame ] = useState("")
  const [ password, setPassword ] = useState("")
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {loading, user, errorMessage} = useSelector(state => state.loginReducer)

  function handleLogin(e){
    e.preventDefault()
    const data = {
      username, password
    }
    dispatch(loginUser(data))
  }

  useEffect(()=>{
    if(user.id){
      navigate("/")
    }
  },[user])

  return (
    <div>
    {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
    <Form className=' d-flex flex-column align-items-center p-5 gap-4'onSubmit={handleLogin}>
      <h1 className='text-success'>Login</h1>
      <Form.Control className='w-25 text-center p-3 rounded-0 outline-0 border-0 bg-success-subtle' type="name" placeholder='Username' value={username} onChange={(e)=> setUserame(e.target.value)} />
      <Form.Control className='w-25 text-center p-3 rounded-0 outline-0 border-0 bg-success-subtle' type="password" placeholder='Password' value={password} onChange={(e)=> setPassword(e.target.value)} />
      <Button type='submit' className='w-25 p-3 rounded-0 outline-0 border-0 bg-success'>{loading ? <Spinner/> : "Login"}</Button>
    </Form>
    </div>
  )
}

export default Login