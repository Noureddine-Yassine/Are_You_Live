import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'

const Teams = () => {
  return (
    <div className='flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24
    xl:px-40 pt-32 text-gray-800 dark:text-white'>

      <Title
        title="Meet Our Team"
        desc="Our team of experts is dedicated to delivering exceptional results for our clients."
      />

      <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5'>
        {teamData.map((team, index) => (
          <div
            key={index}
            className='flex flex-col items-center text-center
            hover:scale-105 duration-500 transition-all cursor-pointer'
          >
            <img src={team.image} alt='' className='w-12 h-12 rounded-full' />
            <div>
              <h3 className='font-bold text-sm'>{team.name}</h3>
              <p className='text-sm opacity-60'>{team.title}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Teams
