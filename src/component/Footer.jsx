import React from 'react'
import { MdFacebook } from "react-icons/md";
import { FaTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    
    <footer className='border-t-4 border-t-gray-700  py-8 '>
     
        <div className=' grid grid-cols-4 justify-between pb-10 mt-15 px-20'>
        <div>
            <img loading="lazy" decoding="async" width="123" height="32" src="https://websitedemos.net/non-profit-organization-04/wp-content/uploads/sites/1476/2023/06/site-logo.svg" alt="" class="wp-image-483"></img>
            <ul className='mt-8 text-xl'>
                <li>The power of giving: Support a</li>
                <li>cause and make a difference</li>
                <li>through charity.</li>
            </ul>
        </div>
        <div className='px-8'>
            <h1 className='text-2xl text-green-600'>About Us</h1>
            <ul className='mt-8  text-xl'>
                <li>Our History</li>
                <li>What We Believe</li>
                <li>Our Programs</li>
                <li>Partners</li>
            </ul>
        </div>
        <div>
            <h1 className='text-2xl text-green-600'>Ways To Give</h1>
          <ul className='mt-8 text-xl'>
            <li>Fundraise</li>
              <li>Planned Giving</li>
                <li>Brand Partnership</li>
                  <li>Legacy Giving</li>
          </ul>
        </div>
        <div>
            <h1 className='text-2xl text-green-600'>Contact Info</h1>
            <ul className='mt-8 text-xl'>
                <li>1234 Thornridge Cir. Syracuse</li>
                   <li>Connecticut 56789</li>
                      <li>(406) 555-0121</li>
                         <li>mail@example.com</li>
            </ul>
        </div>
        </div>
        <div className="h-px bg-black mt-20 mx-auto"></div>
        <div className='  my-7 gap-150 mt-15  text-center inline-flex'>
            <div>
                <p className=' px-15 text-xl'> &copy; {new Date().getFullYear()} Non-Profit Organization. All rights reserved.</p>
            </div>
            <div className='flex gap-9 text-2xl  '>
                <a href=""><MdFacebook /></a> 
                <a href=""><FaTwitter /></a>
                <a href=""><FaInstagram /></a>
                <a href=""><FaYoutube /></a>

                </div>
        </div>
        

    </footer>
    
  )
}

export default Footer