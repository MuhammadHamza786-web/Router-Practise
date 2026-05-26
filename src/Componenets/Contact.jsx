import React from 'react'
import { Link } from 'react-router-dom'

const Contact = () => {
  return (
    <div className='contact'>

    <div>Contact Page</div>

    <Link to={"/"}>GO To Home Page</Link>
    <br/>
    <Link to={"/About"}>Go To About Page</Link>

    </div>


  )
}

export default Contact