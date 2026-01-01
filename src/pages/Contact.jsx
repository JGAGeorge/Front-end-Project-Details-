import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Contact() {
  const {user} = useSelector(state => state.loginReducer)
  const navigate = useNavigate()

  useEffect(()=>{
    if(!user.name){
      navigate("/login")
    }
  })
  return (
    <div>Contact</div>
  )
}

export default Contact