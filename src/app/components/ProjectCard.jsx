'use client'
import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import Button from './Button'
import { motion } from 'framer-motion'

const ProjectCard = ({ index, thumbnail, title, subtitle, desc, tags, detailLink, githubLink, liveLink, figmaLink, behanceLink }) => {
    let imageOnRight = index % 2 === 0 ? true : false;
    const [isMobile, setIsMobile] = useState(true);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Animation variants for image
    const imageVariants = {
        hidden: {
            opacity: 0,
            x: isMobile ? 0 : (imageOnRight ? 100 : -100),
            y: isMobile ? 40 : 0,
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration: 0.7,
                ease: [0.25, 0.1, 0.25, 1],
            }
        }
    };

    // Animation variants for text content
    const textVariants = {
        hidden: {
            opacity: 0,
            x: isMobile ? 0 : (imageOnRight ? -100 : 100),
            y: isMobile ? 40 : 0,
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration: 0.7,
                ease: [0.25, 0.1, 0.25, 1],
                delay: 0.15,
            }
        }
    };

    return (
        <div className={`mb-12 md:mb-20 flex flex-col ${imageOnRight ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-4 md:gap-8 w-full`}>
            <motion.div
                className='shrink-0 overflow-hidden h-[200px] lg:h-[320px] lg:w-[480px] relative md:shadow-xl border-2 border-secondary rounded-lg'
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={imageVariants}
            >
                <motion.div
                    initial={{ scale: 1.1 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="w-full h-full"
                >
                    <Image src={thumbnail} alt={title}
                        fill
                        className="object-cover object-top"
                        quality={100} />
                </motion.div>
            </motion.div>

            <motion.div
                className='flex flex-col justify-between gap-3 md:gap-4 md:py-6'
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={textVariants}
            >
                <div>
                    <h2 className='text-[26px] md:text-[36px] mb-1'>{title}</h2>
                    <h3 className='text-[18px] md:text-[24px] text-secondary'>{subtitle}</h3>
                    <div className='flex flex-wrap gap-1 mt-3'>
                        {tags.map((tag, idx) => (
                            <span key={idx} className='text-foreground px-3 py-1 rounded-full text-xs md:text-[16px] border border-secondary'>
                                {tag}
                            </span>
                        ))}
                    </div>
                    <p className='hidden md:block text-[18px] mt-3 md:mt-4'>{desc}</p>
                </div>

                <div className='flex gap-2'>
                    <Button style='secondary' src={detailLink}>View Details</Button>
                    <Button src={githubLink} className='hidden md:inline-block'>Github Repo</Button>
                    <Button className='pr-4' src={liveLink}>Live Link <img src="/arrow-up-right.svg" alt="" /></Button>
                </div>
            </motion.div>
        </div>
    )
}

export default ProjectCard