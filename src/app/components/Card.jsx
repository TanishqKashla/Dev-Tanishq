'use client'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Card = ({ src, title, desc, link }) => {
  return (
    <Link href={link} data-cursor="4" className='overflow-hidden cursor-pointer block'>
      <div className='overflow-hidden'>
        <Image
          src={src}
          alt={title}
          quality={100}
          width={900}
          height={500}
          className='transition-transform duration-500 transform hover:scale-110'
        />
      </div>

      <h5 className='text-base md:text-2xl pt-2'>{title}</h5>
      <p className='text-sm md:text-lg font-roboto lightgray'>{desc}</p>
    </Link>
  )
}

export default Card
