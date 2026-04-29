import React from "react";
import { useState } from "react"
//USESTATE


const State = () => {
    const [count, setCount]= useState(0);
    const[username, setUsername]=useState("May");

    const increase =()=>{
        setCount(count + 1);

    };
    const decrease =()=>{
        setCount(count -1);

    };
    const changeName=()=>{
        setUsername("Jon");
    };
    
  return (
    <div className='flex ml-24 justify-center items-center'>
        <span className='text-3xl'>The count is:{count}</span>
        <div>

        </div>
        <button
        onClick={increase}
         className='px-10 py-3 bg-amber-200 rounded-2xl text-white cursor-pointer'>+</button>
          <button
        onClick={decrease}
         className='px-10 py-3 bg-amber-200 rounded-2xl text-white cursor-pointer'>-</button>
           <button
    
         className='px-10 py-3 bg-amber-200 rounded-2xl text-white cursor-pointer'>Subscribe</button>


    </div>
  )
}

export default State