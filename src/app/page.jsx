'use client'
import React from 'react'
import Image from 'next/image';
import Button from './components/Button';
import { handleBtnClick } from './utils/handleBtnClick';
import CoolTanishq from './components/CoolTanishq';
import ProjectCard from './components/ProjectCard';
import ServicesDropdown from './components/ServicesDropdown';
import TestimonialCard from './components/TestimonialCard';
import Headings from './components/Headings';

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
      desc: "ClarioAI is a smart study companion that centralizes scattered learning resources into one seamless platform. Instead of switching between",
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
      desc: "ClarioAI is a smart study companion that centralizes scattered learning resources into one seamless platform. Instead of switching between",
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
      title: "Full-Stack MERN Web Applications",
      desc: "I build scalable and dynamic full-stack web applications using the MERN stack, delivering seamless user experiences with secure backend functionality and modern frontend design.",
      tags: ["MongoDB", "Express.js", "React", "Node.js"],
      thumbnail: "/services/1.png",
    },
    {
      title: "Responsive Landing Page Website",
      desc: "I create responsive, fast-loading, and conversion-focused landing pages that help businesses showcase their products, attract users, and boost engagement across all devices.",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
      thumbnail: "/services/2.png",
    },
    {
      title: "UI/UX Design (Web & Mobile)",
      desc: "I design clean, intuitive, and user-centered interfaces for web and mobile apps, ensuring smooth user journeys, modern aesthetics, and strong brand consistency.",
      tags: ["Figma", "Wireframing", "Prototyping"],
      thumbnail: "/services/3.png",
    },
    {
      title: "Website Redesign & Modernization",
      desc: "I revamp outdated websites into modern, visually appealing, and user-friendly experiences with improved layouts, responsiveness, and performance enhancements.",
      tags: ["UI Revamp", "Responsive Design", "Modern UI"],
      thumbnail: "/services/4.png",
    },
    {
      title: "Design-to-Code",
      desc: "I transform Figma designs into fully functional, pixel-perfect websites with clean code, responsive layouts, and smooth interactions that match the original design vision.",
      tags: ["Figma", "React", "Tailwind CSS"],
      thumbnail: "/services/5.png",
    },
  ]

  /* -------------- TESTIMONIALS DETAILS -------------- */

  let testimonialDetails = [
    {
      name: "Tanishq Kashla",
      profession: "Product Manager",
      testimonial: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      photo: "/aboutSectionPhoto.png"
    },
    {
      name: "Tanishq Kashla",
      profession: "Product Manager",
      testimonial: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      photo: "/aboutSectionPhoto.png"
    },
    {
      name: "Tanishq Kashla",
      profession: "Product Manager",
      testimonial: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      photo: "/aboutSectionPhoto.png"
    },
  ]

  let sectionWidth = [1000]


  return (

    <div className=''>

      {/* -------------- HERO SECTION -------------- */}
      <div className='pt-20 md:pt-24 
           bg-[#F6F6F6] 
             bg-[linear-gradient(to_right,#E3E3E3_1.5px,transparent_1.5px),linear-gradient(to_bottom,#E3E3E3_1.5px,transparent_1.5px)] 
             bg-[size:60px_60px] 
             md:bg-[size:90px_90px] 
             bg-repeat'>

        <div className='grid grid-cols-1 lg:grid-cols-2 items-end w-full md:w-[1000px] md:h-[85vh] mx-auto pt-10'>

          <div className='  flex flex-col justify-between h-full'>
            <div className='flex flex-col items-center md:items-start'>

              <h2 className='text-[24px] md:text-[20px]'>Hello there!</h2>

              <h1 className='font-[500] text-[50px] md:text-[80px] mt-3 md:mt-0 mb-4'>
                I'M, {details.name.slice(0, 7).toUpperCase()}
                <span className='text-accent'>.</span>
              </h1>

              <p className='text-[20px] text-secondary'>{details.profession}</p>

              <p className='hidden md:block text-[20px] mt-8 mb-4'>
                {details.description}
              </p>

              <div className="flex gap-3 bg-white w-fit p-2 rounded-full absolute bottom-20 z-10 md:static">
                <Button style='primary' className='pr-2'>
                  My Projects
                  <img src="/Frame 18.svg" alt="" className='h-8' />
                </Button>
                <Button style='outline' className='border-2'>
                  Hire Me
                </Button>
              </div>
            </div>

            <div className='hidden md:block mb-10'>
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

          <div className='overflow-hidden h-[400px] w-full md:h-[550px] relative mt-5'>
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
        <section className='animate-section px-4 md:px-0 pt-10 md:pt-20 pb-12 bg-white'>
          <div className={`w-full lg:w-[1000px] mx-auto`}>

            <div className='flex flex-col-reverse lg:flex-row justify-between'>
              {/* about left */}
              <CoolTanishq />

              {/* about right */}
              <div className='md:w-1/2 md:my-auto h-fit'>
                <h2 className='pt-4 md:pt-0 text-[22px] md:text-[30px]'>
                  {details.about}
                </h2>

                <div className='w-full flex pt-8 md:pt-10 pb-8'>

                  {/* project count */}
                  <div className="w-full border-r-2 border-r-secondary">
                    <h3 className='text-[44px] md:text-[58px]'>{details.project_no}</h3>
                    <p className='text-xs md:text-md'> Projects Completed</p>
                  </div>

                  {/* client satisfaction */}
                  <div className="flex  flex-2 px-5 justify-center w-full border-r-2 border-r-secondary">
                    <div>
                      <h3 className='text-[44px] md:text-[58px]'>{details.client_satisfaction}</h3>
                      <p className='text-xs md:text-md' >Client Satisfaction</p>
                    </div>
                  </div>

                  {/* experience */}
                  <div className="w-full flex justify-end ">
                    <div>
                      <h3 className='text-[44px] md:text-[58px]'>{details.experience}</h3>
                      <p className='text-xs md:text-md'> Years Experience</p>
                    </div>
                  </div>
                </div>

                <div className='flex flex-row justify-between'>
                  <div className='flex gap-2 items-center'>
                    <img src="/phone.svg" alt="" className='h-8 md:h-10' />
                    <p className='text-sm md:text-[18px]'>{details.socialLinks.phone}</p>
                  </div>
                  <div className='flex gap-2 items-center'>
                    <img src="/mail.svg" alt="" className='h-8 md:h-10' />
                    <p className='text-sm md:text-[18px]'>{details.socialLinks.email}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='flex flex-wrap gap-1 md:justify-between mt-8'>
              {details.tags.map((tag, index) => (
                <span key={index} className='no-select bg-white text-foreground px-4 py-2 rounded-full text-[16px] border border-secondary'>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>


        {/* -------------- SERVICES -------------- */}
        <section className='animate-section w-full px-4 md:px-0'>
          <div className={`lg:w-[${sectionWidth}px] mx-auto py-10 md:py-12`}>
            <Headings heading="Services I Provide" />

            <div className='flex flex-col gap-2 md:gap-3'>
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


        {/* -------------- PROJECTS -------------- */}
        <section className='w-full bg-white px-4 md:px-0'>
          <div className={`lg:w-[${sectionWidth}px] mx-auto py-10 pb-6 md:py-12`}>
            <Headings heading="My Projects" />

            <div className=''>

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
          </div>
        </section>


        {/* -------------- TESTIMONIALS -------------- */}
        <section className='animate-section w-full px-4 md:px-0 lg:w-[1000px] mx-auto py-10 md:py-12'>
          <Headings heading="Testimonials" />
          <div className='flex flex-wrap justify-center gap-4 '>
            {testimonialDetails.map((testimonial, index) => (
              <TestimonialCard key={index}
                name={testimonial.name}
                profession={testimonial.profession}
                testimonial={testimonial.testimonial}
                photo={testimonial.photo} />
            ))}
          </div>

        </section>



        {/* -------------- CONTACT ME -------------- */}
        <section className='w-full bg-white'>
          <div className={`lg:w-[${sectionWidth}px] mx-auto py-12 pb-8 flex flex-col items-center`}>
            <h2 className='text-lg md:text-xl'>Happy to hear from you</h2>
            <div data-cursor="5" className='no-select flex gap-5 hover:text-accent hover:underline'>
              <h1 className='text-[50px] md:text-[90px] font-[500] hover:text-accent hover:underline'>Say Hi!</h1>
              <img src="/waving-hand.png" alt="" className='h-12 md:h-20' />
            </div>
            <h2 className='no-select text-lg md:text-xl mb-2 mt-6 md:mt-12'>Stay Connected</h2>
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
        </section>
        <section className='bg-foreground text-white p-4 md:py-8 flex justify-center text-center text-xs md:text-md items-center'>© 2026 - All Rights Reserved. Designed and Developed by Tanishq</section>

      </div >
    </div >
  )
}

export default page