import React from 'react'
import errorImg from "../assets/error.png"
import { Link } from 'react-router-dom'


const Error = () => {
  return (
   <section className='h-screen w-full flex justify-center items-center'>
    <img className='size-85' src={errorImg}alt="error image" />
    <p>Go back <Link to ="/">home</Link>
    </p>
   </section>
  )
}

export default Error;