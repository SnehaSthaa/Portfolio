import React from 'react'
import ProjectCard from './ProjectCard'

const Projects = () => {
  return (
    <div id='Projects' className='p-10 md:p-24 text-white'>
        <h1 className='text-2xl md:text-4xl text-white font-bold'>Projects</h1>
        <div className='py-12 px-8 flex flex-nowrap gap-5 overflow-x-auto'>
  <ProjectCard title="Amazon Clone"  main="This is a Amazon clone Website and used only HTML,CSS & JavaScript."/>
  <ProjectCard 
    title="Hospital Management System"  
    main="A full-stack web application built using the MERN stack (MongoDB, Express.js, React, Node.js). It provides separate dashboards for admins and patients, allowing appointment booking, doctor management, and patient record handling efficiently."
  />
  <ProjectCard 
    title="Personal Portfolio Website"  
    main="A modern and responsive portfolio website developed using React and Tailwind CSS, designed to showcase my skills, projects, and achievements in a clean and interactive way."
  />
  <ProjectCard 
    title="Hotel Booking System"  
    main="A web application built with React and Node.js that allows users to browse available rooms, filter by date and room type, and make bookings. The system includes a user-friendly interface, local storage integration for booking data, and an admin dashboard to manage rooms and reservations efficiently."
  />
</div>



     
      
    </div>
  )
}

export default Projects
