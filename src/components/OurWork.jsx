import React from 'react'
import Title from './Title'
import { motion } from "motion/react"
import  assets from '../assets/assets'
const OurWork = () => {


    const workData = [
        {
            title: "Mobile App marketing",
            description: "We turn bold ideas into powerful digital solutions that connect, engage, and inspire.",
            image: assets.work_mobile_app,
        },
        {
            title: "Dashboard Management",       
            description: "We help you execute and manage your digital dashboards efficiently.",
            image: assets.work_dashboard_management,
            },
        {
            title: "Fitness App promotion",
            description: "We help you create a marketing strategy that drives user engagement and retention.",
            image: assets.work_fitness_app,
        },
        ]
  return (
    <motion.div
    initial="hidden" 
    whileInView="visible"
    transition={{ staggerChildren: 0.2 }}
    viewport={{ once: true }}
     id='our-work' className='flex flex-col items-center gap-7 px-4 sm:px-12
    lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>

      <Title title="Our LatestWork"   desc="We are proud of our latest projects and achievements." />

      <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl '>
        {workData.map((work, index) => (
            <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            
            key={index} className='hover:scale-102 duration-500 transition-all cursor-pointer'>
                <img src={work.image} alt='' className='w-full rounded-xl'/>

                <h3 className='mt-3 mb-2 text-lg font-semibold'>{work.title}

                </h3>
                <p className='text-sm opacity-60 w-5/6'>{work.description}</p>
            </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default OurWork
