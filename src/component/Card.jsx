
import React from 'react'
import { HiOutlineArrowSmRight } from "react-icons/hi";
const Card = ({number , sub , body , link}) => {
  return (
    <div className="p-10 ">
            <h1 className="text-3xl font-bold text-pink-500">{number}</h1>
            <h3 className="text-xl">{sub}</h3>
            <p>{body}</p>
            <a className="font-bold inline-flex items-center hover:cursor-poi gap-2 text-black-600 ">{link}<HiOutlineArrowSmRight /></a>
          </div>
  )
}

export default Card