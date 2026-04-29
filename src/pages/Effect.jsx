import React from 'react'
import { useEffect, useState } from 'react';


const Effect = () => {
    const [count,setcount]=useState(0);
    useEffect (()=>{
        console.log ("Component is Mounted");
        
    },[]);
  return (
    <div onClick= {()=> setcount(count+1)}>Effect</div>

  )
}

export default Effect