import React from 'react'
import AboutImg from "../assets/About.jpeg";
import { IoArrowForward } from "react-icons/io5";



const About = () => {
  return (
    <div id="About" className='text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-Ig p-12'>
        <div>
            <h2 className='text-2xl md:text-4xl font-bold'>About</h2>
            <div className='md:flex flex-wrap flex-col md:flex-row items-center'>
                <img className='md:h-80  w-300 mt-10 mr-10 ' src={AboutImg} alt=''/>
                <ul>
                    <div className='flex gap-3 py-4'>
                        <IoArrowForward size={30} className="mt:1"/>
                        <span className='w-96'>
                            <h1 className='text-xl md:text-2xl  font-semibold leading-normal'>Frontend Developer</h1>
                            <p className='text-sm md:text-md leading-tight'>I’m Sneha Shrestha, a developer who enjoys building websites and applications that are simple, responsive, and user-friendly. I work with <strong>React</strong>, <strong>Html</strong> ,<strong>Tailwind CSS</strong>, <strong>Node.js</strong>, and <strong>MongoDB</strong> to turn ideas into real projects. I love learning new technologies and improving my skills to create better experiences for users.
                  </p>
                  </span>
                  </div>
                   <div className='flex gap-3 py-4'>
                        <IoArrowForward size={30} className="mt:1"/>
                       
                         <span className='w-96'>
                            <h1 className='text-xl md:text-2xl  font-semibold leading-normal'>Education</h1>
                            <p className='text-sm md:text-md leading-tight'>
                                  I am currently in the 8th semester of my Bachelor's degree in <strong>Computer Science and Information Technology (BSc CSIT)</strong> at <strong>Amrit Science Campus</strong>, Lainchaur, Kathmandu. My studies have given me strong skills in programming, web development, and problem-solving, which I apply in my projects and learning journey
                  </p>
                  
                        </span>
                        </div>
                      
                </ul>
            </div>
        </div>
      
    </div>
  )
}

export default About
