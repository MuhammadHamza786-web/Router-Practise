import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className='about'>
<div>About Page</div>
      <Link to={"/"} >Go To Home Page</Link>
      <br/>
      <Link to={"/Contact"} >Go To Contact Page</Link>


     </div>
  )
}

export default About