import React from 'react'

function Logout() {

  return (
    <Form className='d-flex flex-column align-items-center p-5 gap-4'>
      <h1 className='text-success'>Welcome<span>Naturina</span></h1>
      <Button className='w-25 p-3 rounded-0 outline-0 border-0 bg-success' onClick={handleLogout}>Logout</Button>
    </Form>
  )
}

export default Logout