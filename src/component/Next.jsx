import React from 'react'

const Impact = () => {
  return (
    <section className="mt-60 ">
      
      <div className="flex flex-col md:flex-row justify-between  bg-white items-start gap-12 -mt-35  ">
        <div className="flex-1 items-center ">
          <h5 className="uppercase  text-sm font-semibold mb-4 text-green-400 px-10">Our Impact</h5>
          <h1 className="text-5xl font-bold leading-tight text-green-600 px-10">
            The impact we have made in our community
          </h1>
        </div>
        <div className="flex-1 ">
          <p className=" text-green-400 leading-relaxed pt-10 mb-20 px-10 text-justify text-1xl">
            We have made a significant impact in our community through our non-profit organization. 
            By providing services and support to those in need, we have created a positive change. 
            Our efforts have helped to improve the lives of many and we are committed to 
            continuing to make a difference.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4  gap-8">
        <StatItem  number="20M+" label="People served worldwide" />
        <StatItem number="142,790" label="Projects funded" isBorder />
        <StatItem number="1.8M" label="People to take action" isBorder />
        <StatItem number="5,246" label="Partner organizations" isBorder />
      </div>

    </section>
    
  )
}


const StatItem = ({ number, label, isBorder }) => (
  <div className={`flex flex-col items-center text-center ${isBorder ? 'md:border-l border-white' : ''}`}>
    <h2 className="text-5xl font-bold text-green-900 mb-2">{number}</h2>
    <p className="text-green-700">{label}</p>
  </div>
)

export default Impact;