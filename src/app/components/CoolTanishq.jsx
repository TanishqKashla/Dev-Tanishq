'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

const CoolTanishq = () => {
    const [isHovering, setIsHovering] = useState(false);

    return (

        <div onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
            {isHovering ?
                <div data-cursor="2.5" className='relative flex items-center justify-center pt-8 md:pt-0'>
                    <motion.img
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        src="/coolme.svg" alt="" className='hidden md:block w-[120px] md:absolute top-0 -left-28' />
                    <motion.img
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.2, ease: "easeOut", delay: 0.1 }}
                        src="/glasses.png" alt="" className='hidden md:block w-[220px] z-30 md:absolute top-[128px] left-[85px]' />
                    <div  className=' overflow-hidden shrink-0 h-[280px] md:h-[360px] aspect-square relative'>
                        <Image src="/aboutSectionPhoto.png" alt="Tanishq Kashla"
                            fill
                            className="object-contain object-center rounded-full"
                            quality={100} />
                    </div>
                </div>
                :
                <div className='relative flex items-center justify-center pt-8 md:pt-0'>
                    <div className=' overflow-hidden shrink-0 h-[280px] md:h-[360px] aspect-square relative'>
                        <Image src="/aboutSectionPhoto.png" alt="Tanishq Kashla"
                            fill
                            className="object-contain object-center rounded-full"
                            quality={100} />
                    </div>
                </div>
            }
        </div >
    )
}

export default CoolTanishq