import React from 'react'

const Section = () => {
  return (
    <div className='  bg-gray-50 p-15 relative flex items-center px-6 md:px-12'>
        <div  className='space-y-7   '>
            <h4 className='text-black-900 text-sm uppercase'>About Us</h4>
            <h2 className='text-green-600 font-bold font-sans  leading-tight  text-3xl mt-4 lg:text-5xl   '>Our journey of compassion  and hope</h2>
            <p className='   mt-6 text-gray-700 leading-relaxed max-w-lg  '>Join us on a journey towards compassion and hope. Through our non-profit organisation, we strive to make a positive impact on the world. Give back to your community and be a part of something greater than yourself.</p>
            <p className='mt-4 text-gray-500 max-w-lg '>A transformational journey towards bringing hope and compassion to the world.</p>
            <button className='hover:bg-black hover:text-white  mt-6  text-green-500 rounded-xl py-4 hover:cursor-pointer text-xl px-3  border '>Read More</button>
        </div>
        <div className='grid grid-cols-2 gap-8'>
            <img className='rounded-2xl object-cover  h-56  mt-20' decoding="async" width="320" height="350" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0001.jpg" alt="" sizes="(max-width: 320px) 100vw, 320px"></img>
            <img className='rounded-3xl object-cover mt-25 h-56' src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-02.jpg" alt="" />
             <img className='rounded-4xl object-cover   h-60' src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-03.jpg" alt="" />
             <img className='rounded-4xl object-cover  w-full mt-6 h-76'  src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-0004.jpg" alt="" />
        </div>
    </div>
    
  )
}
export default Section
