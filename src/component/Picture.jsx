import React from 'react'
import Another from './Another'
import { FaArrowRight } from "react-icons/fa6";

const Picture = () => {
    const picture=[
         {
      image:  "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-06.jpg",
      sub: "The Special One",
      body: "Join our non-profit organisation to help create a brighter future for those in need. Every donation counts towards making a difference in the lives of those less fortunate.",
      link: "Read More",
    },
         {
      image: "https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/home-07.jpg",
      sub: "A Better Education for Everyone",
      body: "Our non-profit organisation is dedicated to improving access to education for all. With your support, we can help provide the resources and opportunities needed for success.",
      link: "Read More",
    },

    ]
   

  return (
    <div className='bg-gray-100'>
        <Another/>
     <div className="grid grid-cols-2 gap-15 divide-x w-[90%]  mt-30 rounded-3xl border-green-550  bg-gray-50 mx-auto ">

          {picture.map((t, index) => (

         
            <div key={index} className="p-10 -mt- space-y-2 ">
              <img src={t.image} className="text-3xl font-bold mb-10 -mt-30 rounded-4xl text-gray-500"/>
              <h3 className="text-3xl text-green-900">{t.sub}</h3>
              <p className='text-green-400 '>{t.body} </p>
              <a className="ffont-bold text-gray-600 mt-10  flex gap-4 hover:cursor-pointer items-center">
                {t.link} <FaArrowRight />
              </a>
            </div> ))}
        </div>

           <div className='mt-30 text-center py-24'>
            <h1 className=' text-xl text-black mb-10'>OUR PARTNERS</h1>
            <div className='flex justify-between'>
                <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-01.svg" alt="" />
          <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-02.svg" alt="" />
           <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-03.svg" alt="" />
           <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-04.svg" alt="" />
           <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-05.svg" alt="" />
           <img src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/logo-06.svg" alt="" />
            </div>

        </div>
        </div>
        
  )
}

export default Picture