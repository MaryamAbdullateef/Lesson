import React, { useState } from 'react'

const Another = () => {
  const[modal,setModal]=useState(false);
    const openModal = () =>{
      setModal=(!modal);
    }
  return (
    
  
    <section className='py-20 relative border-t-red-500  z-10'>
      <div className='   '>
        <div className='text-white bg-green-500  relative   flex gap-35 m-20  px-7 py-12 rounded-2xl '>
         
          {<div className='m-2   items-center'>
            <h1 className='text-5xl  m-2'>We can create a better tomorrow</h1>
            <p className=' text:4xl  font-bold   mx-2 mt-5  text-xl '>Every dollar counts and helps us bring hope and essential resources to those in need.</p>
          </div>}
          <button className='text-green-500 bg-white   hover:cursor-pointer hover:bg-black hover:text-white m-7 px-7 text-xl  py-4 rounded-xl'>Donate Now</button>
        </div>
        {modal && (
          <div className='bg-white text-red-600 rounded-2xl p-10 w-fit'>
            <h1>Thank you for your donation </h1>
          </div>
        )}
        
    <div className='flex gap-3    shadow-2xl  -mt-39 bg-gray-200 '>
        <div className='px-20 items-center mt-40   overflow-hidden rounded-3xl '>
            <img className='rounded-3xl object-cover mr-30  shadow-lg'  width="560" height="560" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05.jpg" class="attachment-large size-large wp-image-376" alt="" srcset="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05.jpg 560w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05-300x300.jpg 300w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05-150x150.jpg 150w, https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-05-400x400.jpg 400w" sizes="(max-width: 560px) 100vw, 560px"></img>
        </div>
        <div className='m-2  mt-40'>
            <h4 className='text-black-900 text-sm uppercase'>Get Involved</h4>
            <h2 className='text-black font-bold font-sans  leading-tight  text-7xl mt-4 lg:text-5xl   '>Join our movement for change</h2>
            <p className='   mt-6 text-black- leading-relaxed max-w-lg  '>Join our non-profit organisation and be a part of our movement for positive change. We empower communities, support vulnerable individuals and strive towards building an equitable society. Together, we can create a better world. Join us now!.</p>
            <p className='mt-4 text-gray-500 max-w-lg '>Become part of a transformative movement by supporting our non-profit organization. Together we can make lasting change.</p>
            <button className='hover:bg-black hover:text-white  mt-6  text-green-500 rounded-xl py-4 hover:cursor-pointer text-xl px-3  border '>Register Now</button>
        </div>
    </div>
      </div>
      <div className='mt-30 text-center  ' >
        <h1 className='  text-5xl text-green-700   mb-7  font-bold' >Inspiring tales of transformation</h1>
        <p className='text-black px-51 font-light   mx-5  text-xl'>Get inspired by the remarkable stories of transformation through our non-profit organization. Join us in making a positive impact today.</p>
      </div>
    </section>
  )
}

export default Another;