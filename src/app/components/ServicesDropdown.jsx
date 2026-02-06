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
                className={`w-full flex items-center justify-between rounded-3xl p-5 px-12
                    ${isOpen ? 'bg-foreground rounded-ee-none rounded-bl-none' : 'bg-background border-2 border-[#e3e3e3] border-box'}
                    `}>
                <div className="flex items-center gap-16">
                    <span className={`text-[28px] font-[400] ${isOpen ? 'text-white' : ''}`}>0{count + 1}.</span>
                    <h2 className={`text-[28px] font-[500] ${isOpen ? 'text-white' : ''}`}>{title}</h2>
                </div>

                <div className={`bg-accent p-3 rounded-full`}>
                    <img src="/arrow-up-right.svg" alt="toggle" />
                </div>
            </button>

            {/* Collapsible content */}
            <div
                className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="bg-foreground rounded-ee-3xl rounded-bl-3xl p-5 px-12 pb-10">
                    
                    <div className='flex justify-between gap-8'>
                        <div className='flex flex-col justify-between'>
                            <div className=''>
                                <div className='flex gap-2 flex-wrap '>
                                    {tags.map((tag, index) => (
                                        <span key={index} className='bg-white/20 text-white/90 px-4 py-2 rounded-full text-[16px] border border-secondary'>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className='text-white/90 mt-4 text-[18px]'>{desc}</p>
                            </div>
                            <Button className='w-fit' style='secondary'>Let's Talk</Button>
                        </div>
                        <div className='shrink-0 overflow-hidden h-[240px] aspect-[3/2] relative shadow-xl border-2 border-secondary rounded-lg'>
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