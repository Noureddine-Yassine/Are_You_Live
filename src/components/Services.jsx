import React from 'react'
import assets from '../assets/assets'
import Title from './Title'

const Services = () => {
const servicesData = [
  {
    title: 'Advertising',
    description: 'we turn  bol ideas into powerful digital solutions that Connect, engage...',
    icon: assets.ads_icon
  },
   {
    title: 'Content Marketing',
    description: 'we help you excute  your plan and deliver resuls.',
    icon: assets.marketing_icon
  },
 {
    title: 'Content writing',
    description: 'we  help you create a marketing strategy that aligns with your business goals.',
    icon: assets.content_icon
  },
   {
    title: 'Social Media',
    description: 'we  help you build a strong online presence and reach your target audience.',
    icon: assets.social_icon
  },
]
  return (
    <div
      id='services'
      className='relative flex flex-col items-center gap-7 px-4
      sm:px-12 lg:px-24 xl:px-40 pt-24 text-gray-700 dark:text-white'
    >

      <img
        src={assets.bgImage2}
        alt=''
        className='absolute -top-24 -left-24 -z-10 dark:hidden'
      />

      <Title
        title="How can we help you?"
        desc="From strategy to execution,we craft digital solutions that help you grow your business."
      />

      <div className='flex flex-col md:grid grid-cols-2'>
        {servicesData.map((service, index) => (
         
            <ServiceCard key={index} service={service} index={index} />
        ))}
      </div>

    </div>
  )
}

export default Services
