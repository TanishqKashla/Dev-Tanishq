import Image from 'next/image'
import React from 'react'

const TestimonialCard = ({ name, profession, testimonial, photo }) => {
  return (
      <div className='bg-white flex flex-col gap-5 md:w-[300px]  p-8 pb-10 border border-[#c4c4c4] rounded-2xl'>
          <div className='flex gap-4'>
              <Image src={photo} alt="testimonial" width={40} height={40} className='rounded-full' />
              <div className='flex flex-col gap-1'>
                  <h2 className='text-[18px]'>{name}</h2>
                  <h3 className='text-secondary'>{profession}</h3>
              </div>
          </div>
          <p className=' leading-5'>{testimonial}</p>
          
    </div>
  )
}

export default TestimonialCard