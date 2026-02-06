import Image from 'next/image'
import React from 'react'
import Button from './Button'

const ProjectCard = ({ index, thumbnail, title, subtitle, desc, tags, detailLink, githubLink, liveLink, figmaLink, behanceLink }) => {
    let imageOnRight = index % 2 === 0 ? true : false;

    return (
        <div className={`mb-20 flex ${imageOnRight ? 'flex-row' : 'flex-row-reverse'} gap-8 w-full`}>
            <div className='shrink-0 overflow-hidden h-[320px] w-[480px] relative shadow-xl border-2 border-secondary rounded-lg'>
                <Image src={thumbnail} alt={title}
                    fill
                    className="object-cover "
                    quality={100} />
            </div>
            <div className='flex flex-col justify-between gap-4 py-6'>
                <div>
                    <h2 className='text-[36px] mb-1'>{title}</h2>
                    <h3 className='text-[24px] text-secondary'>{subtitle}</h3>
                    <div className='flex mt-3'>
                        {tags.map((tag, idx) => (
                            <span key={idx} className='text-foreground px-3 py-1 rounded-full text-[16px] border border-secondary mr-2'>
                                {tag}
                            </span>
                        ))}
                    </div>
                    <p className='text-[18px] mt-4'>{desc}</p>
                </div>

                <div className='flex gap-3 '>
                    <Button style='secondary' src={detailLink}>View Details</Button>
                    <Button src={githubLink}>Github Repo</Button>
                    <Button className='pr-4' src={liveLink}>Live Link <img src="/arrow-up-right.svg" alt="" /></Button>
                </div>
            </div>
        </div>
    )
}

export default ProjectCard