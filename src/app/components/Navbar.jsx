'use client'
import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Button from './Button'

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollYRef.current) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`fixed w-[80vw] mx-auto left-0 right-0 bg-white/65   border-2 border-[#e3e3e3] shadow-lg backdrop-blur-lg rounded-full z-50 p-2 pl-8 transition-all duration-300 ${isVisible ? 'top-5 translate-y-0' : '-top-20 -translate-y-full'}`}>
      
      <div className='flex justify-between items-center'>

        <div>
          <Image src="/logo.svg" alt="logo" width={44} height={44} />
        </div>

        <div>
          <ul className='flex gap-8'>
            <li>Home</li>
            <li>About</li>
            <li>Projects</li>
            <li>Testimonials </li>
          </ul>
        </div>

        <Button style='primary' src="about-me">
          Contact Me
        </Button>
      </div>
    </div>
  )
}

export default Navbar