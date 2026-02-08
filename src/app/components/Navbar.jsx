'use client'
import React, { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Button from './Button'
import MobileSidebarMenu from './MobileSidebarMenu'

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
    <div className={`fixed w-[96%] md:w-[80vw] mx-auto left-0 right-0 bg-white/60   border-2 border-[#e3e3e3] shadow-lg backdrop-blur-lg rounded-full z-50 p-2 pr-6 md:pr-2 md:p-2 pl-8 md:pl-8 transition-all duration-300 ${isVisible ? 'top-5 translate-y-0' : '-top-20 -translate-y-full'}`}>

      <div className='flex justify-between items-center'>

        <div data-cursor="2.5">
          <img src="/logo.svg" alt="logo" className='h-[40px] md:h-[50px] w-[40px] md:w-[50px]' />
        </div>

        <div className='hidden md:block'>
          <ul className='flex gap-8'>
            <li data-cursor="2.5" className='hover:font-bold'>Home</li>
            <li data-cursor="2.5" className='hover:font-bold'>About</li>
            <li data-cursor="2.5" className='hover:font-bold'>Projects</li>
            <li data-cursor="2.5" className='hover:font-bold'>Testimonials </li>
          </ul>
        </div>

        <Button style='primary' src="about-me" className='hidden md:block'>
          Contact Me
        </Button>

        <MobileSidebarMenu />
      </div>
    </div>
  )
}

export default Navbar