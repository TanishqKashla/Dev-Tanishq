import Image from 'next/image'
import React, { useState } from 'react'
import Button from './Button'

const ServicesDropdown = ({count, title, desc, tags, thumbnail}) => {
    const [isOpen, setIsOpen] = useState(false)
    const toggle = () => setIsOpen((s) => !s)

    return (
        <div className="w-full">
            {/* Header - always visible, toggles content */}
            <button
                onClick={toggle}
                aria-expanded={isOpen}
                className={`w-full flex items-center justify-between p-3 md:p-5 px-5 md:px-12
                    ${isOpen ? 'bg-[#2c182d] rounded-tl-2xl md:rounded-tl-3xl rounded-tr-2xl md:rounded-tr-3xl' : 'bg-white border-2 rounded-2xl md:rounded-3xl border-[#e3e3e3] border-box'}
                    `}>
                <div className="flex w-full items-center  md:gap-16">
                    <span className={`text-lg md:text-[28px] font-[400] ${isOpen ? 'text-white' : ''}`}>0{count + 1}.</span>
                    <h2 className={` w-full md:w-fit text-[18px] md:text-[28px] font-[500] ${isOpen ? 'text-white' : ''}`}>{title}</h2>
                </div>

                <div className={`bg-accent p-1 md:p-3 rounded-full ${isOpen ? 'rotate-45' : 'rotate-0'} transition-transform duration-300`}>
                    <img src="/arrow-up-right.svg" alt="toggle" />
                </div>
            </button>

            {/* Collapsible content */}
            <div
                className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="bg-[#2c182d] rounded-ee-3xl rounded-bl-3xl p-5 md:px-12 pb-10">
                    
                    <div className='flex flex-col md:flex-row justify-between gap-8'>
                        <div className='flex flex-col justify-between'>
                            <div className=''>
                                <div className='flex gap-2 flex-wrap '>
                                    {tags.map((tag, index) => (
                                        <span key={index} className='no-select bg-white/20 text-white/90 px-2 md:px-4 py-1 md:py-2 rounded-full text-xs md:text-[16px] border border-secondary'>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className='text-white/90 mt-4 text-[18px] leading-[23px] md:leading-6'>{desc}</p>
                            </div>
                            <Button className='w-fit mt-4' style='secondary'>Let's Talk</Button>
                        </div>
                        <div className='shrink-0 overflow-hidden md:h-[240px] aspect-[3/2] relative shadow-xl border border-[#727272] rounded-lg'>
                            <Image src={thumbnail} alt={title}
                                fill
                                className="object-cover "
                                quality={100} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServicesDropdown