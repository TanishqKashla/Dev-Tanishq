'use client'
import React from 'react'
import Image from 'next/image';
import Button from './components/Button';
import { handleBtnClick } from './utils/handleBtnClick';
import CoolTanishq from './components/CoolTanishq';
import ProjectCard from './components/ProjectCard';
import ServicesDropdown from './components/ServicesDropdown';

const page = () => {

  /* -------------- PERSONAL DETAILS -------------- */

  let details = {
    name: "Tanishq Kashla",
    profession: "Full Stack Developer & UI/UX Designer",
    description: "Blending clean code and thoughtful design to create seamless, user-focused digital experiences. I bring ideas to life with precision and creativity.",
    socialLinks: {
      github: "https://github.com/TanishqKashla",
      linkedin: "https://www.linkedin.com/in/tanishqkashla/",
      instagram: "https://www.instagram.com/iam_taniiishq/",
      email: "tanishqkashla11@gmail.com",
      phone: "+91 78274-41287",
    },
    about: "I am Tanishq Kashla, helping brands and startups build meaningful digital products through code and design.",
    project_no: "15+",
    client_satisfaction: "98%",
    experience: "2+",
    tags: ["Website Development", "Full Stack Dev", "Frontend Dev", "UI/UX Design", "Figma", "Wireframes", "Prototyping"],

  };

  /* -------------- PROJECT DETAILS -------------- */
  let projectDetails = [

    {
      thumbnail: "/projects/clario/thumbnail.png",
      title: "ClarioAI",
      subtitle: "AI-Powered Study Companion",
      desc: "ClarioAI is a smart study companion that centralizes scattered learning resources into one seamless platform. Instead of switching between YouTube, notes, ChatGPT, and documents, students can organize everything in one place",
      tags: ["AI", "LLM", "Next.js", "Tailwind CSS", "MongoDB"],
      detailLink: "/projects/clario",
      githubLink: "",
      liveLink: "https://clarioai.com/",
      figmaLink: "",
      behanceLink: "",
    },
    {
      thumbnail: "/projects/writeit/thumbnail.png",
      title: "Write It Blogs",
      subtitle: "Personal Blog Web Project",
      desc: "This was a personal full-stack project where I built a blogging platform that allows users to read blogs, create profiles, and publish their own blogs with full CRUD functionalities, including editing and deleting posts.",
      tags: ["AI", "LLM", "Next.js", "Tailwind CSS", "MongoDB"],
      detailLink: "/projects/clario",
      githubLink: "",
      liveLink: "https://clarioai.com/",
      figmaLink: "",
      behanceLink: "",
    },
    {
      thumbnail: "/projects/clario/thumbnail.png",
      title: "ClarioAI",
      subtitle: "AI-Powered Study Companion",
      desc: "ClarioAI is a smart study companion that centralizes scattered learning resources into one seamless platform. Instead of switching between YouTube, notes, ChatGPT, and documents, students can organize everything in one place",
      tags: ["AI", "LLM", "Next.js", "Tailwind CSS", "MongoDB"],
      detailLink: "/projects/clario",
      githubLink: "",
      liveLink: "https://clarioai.com/",
      figmaLink: "",
      behanceLink: "",
    },
    {
      thumbnail: "/projects/writeit/thumbnail.png",
      title: "Write It Blogs",
      subtitle: "Personal Blog Web Project",
      desc: "This was a personal full-stack project where I built a blogging platform that allows users to read blogs, create profiles, and publish their own blogs with full CRUD functionalities, including editing and deleting posts.",
      tags: ["AI", "LLM", "Next.js", "Tailwind CSS", "MongoDB"],
      detailLink: "/projects/clario",
      githubLink: "",
      liveLink: "https://clarioai.com/",
      figmaLink: "",
      behanceLink: "",
    },
  ]

  /* -------------- SERVICES DETAILS -------------- */
  let serviceDetails = [
    {
      title: "UI/UX Design",
      desc: "I create designs that adapt seamlessly to different screen sizes and devices, ensuring a consistent and user-friendly experience for all users.",
      tags: ["Responsive Design"],
      thumbnail: "/services/uiux.png",
    },
    {
      title: "Landing Page Development",
      desc: "I specialize in crafting visually stunning and high-converting landing pages that effectively communicate your brand's message and drive user engagement.",
      tags: ["Next.js", "Tailwind CSS"],
      thumbnail: "/services/landingpage.png",
    },
    {
      title: "Full Stack Development",
      desc: "I offer end-to-end web development services, from designing intuitive user interfaces to building robust backend systems, ensuring a seamless and efficient digital experience.",
      tags: ["MERN Stack", "APIs", "Databases"],
      thumbnail: "/services/fullstack.png",
    },
  ]

  let sectionWidth = [1000]


  return (

    /* -------------- HERO SECTION -------------- */
    <div className='pb-[1000px]'>
      <div className='pt-24 
           bg-[#F6F6F6] 
             bg-[linear-gradient(to_right,#E3E3E3_1.5px,transparent_1.5px),linear-gradient(to_bottom,#E3E3E3_1.5px,transparent_1.5px)] 
             bg-[size:90px_90px] 
             bg-repeat'>
        <div className='grid grid-cols-2 w-[1000px] h-[85vh] mx-auto pt-10'>

          <div className='flex flex-col justify-between'>
            <div>

              <h2 className='font-[400] text-[20px]'>Hello there!</h2>

              <h1 className='font-[500] text-[80px] mb-4'>
                I'M, {details.name.slice(0, 7).toUpperCase()}
                <span className='text-accent'>.</span>
              </h1>

              <p className='text-[20px] text-secondary'>{details.profession}</p>

              <p className='text-[20px] mt-8 mb-4'>
                {details.description}
              </p>

              <div className='flex gap-3 bg-white w-fit p-2 rounded-full'>
                <Button style='primary' className='pr-2'>
                  My Projects
                  <img src="/Frame 18.svg" alt="" className='h-8' />
                </Button>
                <Button style='outline' className='border-2'>
                  Hire Me
                </Button>
              </div>
            </div>

            <div className='mb-10'>
              <p className='text-[24px] text-secondary mb-4'>Connect with me</p>
              <div className='flex gap-5'>
                <img src="/github.svg" alt="github" className='h-10'
                  onClick={handleBtnClick(details.socialLinks.github)}
                  data-cursor="2" />

                <img src="/linkedin.svg" alt="linkedin" className='h-10'
                  onClick={handleBtnClick(details.socialLinks.linkedin)}
                  data-cursor="2" />

                <img src="/instagram.svg" alt="instagram" className='h-10'
                  onClick={handleBtnClick(details.socialLinks.instagram)}
                  data-cursor="2" />
              </div>
            </div>

          </div>

          <div className=' overflow-hidden h-full w-full relative'>
            <Image src="/hero.png" alt="Tanishq Kashla"
              fill
              className="object-contain object-center "
              quality={100} />
          </div>

        </div>
      </div>

      {/* -------------- SECTIONS -------------- */}
      <div>

        {/* -------------- ABOUT -------------- */}
        <section className=' pt-20 pb-12 bg-white'>
          <div className={`w-[${sectionWidth[0]}px] mx-auto`}>

            <div className='flex justify-between'>
              {/* about left */}
              <CoolTanishq />

              {/* about right */}
              <div className='w-1/2 my-auto h-fit'>
                <h2 className='text-[30px]'>
                  {details.about}
                </h2>

                <div className='w-full flex pt-10 pb-8'>

                  {/* project count */}
                  <div className="w-full border-r-2 border-r-secondary">
                    <h3 className='text-[58px]'>{details.project_no}</h3>
                    <p className=''> Projects Completed</p>
                  </div>

                  {/* client satisfaction */}
                  <div className="flex  flex-2 px-5 justify-center w-full border-r-2 border-r-secondary">
                    <div>
                      <h3 className='text-[58px]'>{details.client_satisfaction}</h3>
                      <p>Client Satisfaction</p>
                    </div>
                  </div>

                  {/* experience */}
                  <div className="w-full flex justify-end ">
                    <div>
                      <h3 className='text-[58px]'>{details.experience}</h3>
                      <p> Years Experience</p>
                    </div>
                  </div>
                </div>

                <div className='flex justify-between'>
                  <div className='flex gap-3 items-center'>
                    <img src="/phone.svg" alt="" className='h-10' />
                    <p className='text-[18px]'>{details.socialLinks.phone}</p>
                  </div>
                  <div className='flex gap-3 items-center'>
                    <img src="/mail.svg" alt="" className='h-10' />
                    <p className='text-[18px]'>{details.socialLinks.email}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='flex justify-between mt-8'>
              {details.tags.map((tag, index) => (
                <span key={index} className='bg-white text-foreground px-4 py-2 rounded-full text-[16px] border border-secondary'>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* -------------- PROJECTS -------------- */}
        <section className={`w-[${sectionWidth[0]}px] mx-auto pt-12`}>
          <h1 className='text-[48px] font-[500]'>My Projects</h1>

          <div className='mt-12'>

            {projectDetails.map((project, index) => (
              <ProjectCard key={index} index={index}
                thumbnail={project.thumbnail}
                title={project.title}
                subtitle={project.subtitle}
                desc={project.desc}
                tags={project.tags}
                liveLink={project.liveLink}
                figmaLink={project.figmaLink}
                behanceLink={project.behanceLink} />
            ))}
          </div>
        </section>

        {/* -------------- SERVICES -------------- */}
        <section className='bg-white w-full'>
          <div className={`w-[${sectionWidth}px] mx-auto py-12`}>
            <h1 className='text-[48px] font-[500]'>Services I Provide</h1>

            <div className='flex flex-col gap-5 mt-12'>
              {

                serviceDetails.map((service, index) => (
                  <ServicesDropdown key={index}
                    count={index}
                    title={service.title}
                    desc={service.desc}
                    tags={service.tags}
                    thumbnail={service.thumbnail} />
                ))
              }
            </div>

          </div>
        </section>
      </div>
    </div>
  )
}

export default page