import React, { Suspense, useEffect } from 'react'

// import Hero from '../component/Hero'
import Howto from '../component/Howto'
import Section from '../component/Section'
import Next from '../component/Next'
import Picture from '../component/Picture'
import Spinner from '../component/Spinner'


const Hero = React.lazy(
  () =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve(import("../component/Hero"));
      }, 1000);
    }),
);

const Home = () => {
  useEffect(()=>{
    console.log("component mounted")
  },[]);
  return (
    <div>
      <Suspense fallback={<Spinner/>}>
          <Hero/>
      </Suspense>
         
   
     <Howto/>
     <Section/>
     <Next/>
     
  
     <Picture/>
     </div>
  )
}

export default Home