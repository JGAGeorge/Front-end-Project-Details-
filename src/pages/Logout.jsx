import React from 'react'
import { logout } from '../features/userSlice'
import { useDispatch } from 'react-redux'

function Logout() {
    const dispatch = useDispatch()
    
    function handleLogout(e){
        e.preventDefault()
        dispatch(logout())
    }
  return (
    <Form className='d-flex flex-column align-items-center p-5 gap-4'>
      <h1 className='text-success'>Welcome<span>Naturina</span></h1>
      <Button className='w-25 p-3 rounded-0 outline-0 border-0 bg-success' onClick={handleLogout}>Logout</Button>
    </Form>
  )
}

export default Logout