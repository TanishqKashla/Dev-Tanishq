'use client'
import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Button from './Button'

const MobileSidebarMenu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Prevent scrolling when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; }
    }, [isOpen]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

    const closeMenu = () => {
        setIsOpen(false);
    }

    return (
        <div className='block md:hidden'>
            {/* Menu Trigger */}
            <div onClick={toggleMenu} className='cursor-pointer'>
                <img src="/menu.svg" alt="menu" />
            </div>

            {/* Sidebar */}
            {mounted && createPortal(
                <div
                    className={`fixed inset-0 z-[9999] bg-white h-screen w-screen flex flex-col items-center pt-32 transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
                        }`}
                >
                    {/* Close Button */}
                    <div
                        onClick={closeMenu}
                        className='absolute top-6 right-6 p-2 cursor-pointer'
                    >
                        <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </div>

                    {/* Menu Items */}
                    <ul className='flex flex-col gap-6 font-medium text-center'>
                        <li onClick={closeMenu} className='text-2xl cursor-pointer hover:text-gray-600 transition-colors'>Home</li>
                        <li onClick={closeMenu} className='text-2xl cursor-pointer hover:text-gray-600 transition-colors'>About</li>
                        <li onClick={closeMenu} className='text-2xl cursor-pointer hover:text-gray-600 transition-colors'>Projects</li>
                        <li onClick={closeMenu} className='text-2xl cursor-pointer hover:text-gray-600 transition-colors'>Testimonials</li>
                        <li>
                            <Button style='primary' src="about-me" onClick={closeMenu} className='text-xl'>
                                Hire Me
                            </Button>
                        </li>
                    </ul>
                    <div className='flex flex-col justify-between mt-32 gap-5'>
                        <div className='flex gap-2 items-center'>
                            <img src="/phone.svg" alt="" className='h-8 md:h-10' />
                            <p className='text-[18px]'>+91 78274-41287</p>
                        </div>
                        <div className='flex gap-2 items-center'>
                            <img src="/mail.svg" alt="" className='h-8 md:h-10' />
                            <p className='text-[18px]'>tanishqkashla11@gmail.com</p>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    )
}

export default MobileSidebarMenu