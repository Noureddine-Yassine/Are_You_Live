
import React from 'react'
import assets from '../assets/assets'

import { motion } from "motion/react"
const Footer = ({theme}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
 className='bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-40 px-4
    sm:px-10 lg:px-24 xl:px-40'>
      
<div className='flex justify-between lg:items-center max-lg:flex-col gap-10'>
    <motion.div
        initial={{ opacity: 0, y: 30 }} 
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6,delay:0.2 }}
        viewport={{ once: true }}
       className='space-y-5 text-sm text-gray-700
    dark:text-gray-400'>
        <img src={ theme === 'dark' ? assets.logo_dark : assets.logo} alt="Logo" className='w-12 sm:w-44' />
<p className='max-w-md'>From strategic planning to execution, we're here to help you succeed.</p>

<u className='flex gap-8'>
<li><a className='hover:text-primary' href="#hero">Home</a></li>
<li><a className='hover:text-primary' href="#services">Services</a></li>
<li><a className='hover:text-primary' href="#our-work">Our Work</a></li>
<li><a className='hover:text-primary' href="#contact-us">Contact Us</a></li>    
</u>


    </motion.div>
    <motion.div
        initial={{ opacity: 0, y: 30 }} 
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6,delay:0.3 }}
        viewport={{ once: true }}
       className='text-gray-600 dark:text-gray-400'>
        <h3 className='font-semibold'>Subscribe to our news, articles and updates? sent to ouer newsletter</h3>
        <p className='text-sm mt-2 mb-6'>The latest industry news, interviews, technologies and resources.  
<div className='flex gap-2 text-sm'>
    <input type="email" placeholder="Enter your email" className="w-full p-3 text-sm outline-none rounded dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-500" />
    <button className="bg-primary text-white px-6 ">Subscribe</button>
</div>
        </p>


    </motion.div>
</div>
<hr  className='border-gray-300 dark:border-gray-600 my-6'/>

<motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6,delay:0.4 }}
        viewport={{ once: true }}
 className='pb-6 text-sm text-gray-500 flex
justify-center sm:justify-between gap-4 flex-wrap'>
    <p> Copyright © 2024 AreYouLive. All rights reserved.</p>
    <div className=' flex items-center justify-between gap-4'>
        <img src={assets.facebook_icon} alt="Facebook Icon" className="w-6 h-6" />
        <img src={assets.twitter_icon} alt="Twitter Icon" className="w-6 h-6 mx-4" />
        <img src={assets.linkedin_icon} alt="LinkedIn Icon" className="w-6 h-6" /> 
        <img src={assets.instagram_icon} alt="Instagram Icon" className="w-6 h-6 mx-4" /> 


    </div>
</motion.div>
    </motion.div>
  )
}

export default Footer
