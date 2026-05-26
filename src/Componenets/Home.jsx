import React from 'react'
import { Link } from 'react-router-dom'
const Home = () => {
  return (
    <div className='home'>

    <div>Home page</div>

    <Link to={"/About"}>Go To About Page</Link>
    <br/>
    <Link to={"/Contact"}>Go To Contact Page</Link>
     
    </div>
  )
}

export default Home