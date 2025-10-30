import React from 'react'
import { FaCss3 , FaFigma ,  FaGithub, FaHtml5 , FaJs, FaReact} from "react-icons/fa"
import { SiNodedotjs } from "react-icons/si";
import { FaGoogle } from "react-icons/fa";
import { SiMongodb } from 'react-icons/si';
import { RiNetflixFill } from '@remixicon/react';
import { FaAmazon } from 'react-icons/fa';

const Experience = () => {
  return (
    <div id='Experience' className='p-10 md:p-24'>
        <h1 className='text-2xl md:text-4xl text-white font-bold'>Experience</h1>
        <div className="flex flex-wrap items-center justify-around">
            <div className="flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10">
            <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
                <FaHtml5 color='#E34F26' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
                <FaCss3 color='#1572b6' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
                <FaReact color='#61DAFB' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
                <FaJs color='#F7DF1E' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
                <FaFigma color='#F24E1E' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
                <FaHtml5 color='#E34F26' size={50}/>
                </span>
                <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
                <SiMongodb color='#47A248' size={50}/>
                </span>
                <span className="p-3 bg-zinc-900 rounded-2xl shadow-md hover:scale-110 transition-transform">
  <FaGithub color="#fff" size={50} />
</span>

                 <span className='p-3 bg-zinc-950 flex items-center rounded-2xl'>
                <SiNodedotjs color='#FF4438' size={50}/>
                </span>

                </div>
                <p className="text-white text-base leading-relaxed max-w-2xl mx-auto text-center mt-4 px-4">
  I am a BSc CSIT student from Amrit Science Campus with a strong interest in web development. 
  I have learned and practiced working with the MERN stack - MongoDB, Express.js, React, and Node.js. 
  Even though I don’t have job experience yet, I have built several projects to improve my skills. 
  I am a quick learner, hardworking, and always ready to take on new challenges. 
  I want to start my career where I can use my knowledge, learn more, and grow as a developer.
</p>

                
                </div>
        </div>
      
   
  )
}

export default Experience
