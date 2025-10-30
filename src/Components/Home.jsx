import React from 'react'
import avatarImg from "../assets/Sneha.png"
import TextChange from './TextChange.jsx'

const Home = () => {
  return (
    <div className='text-white flex w-full justify-between items-start p-10 md:p-20'>
      <div className='md:w-2/4 md:pt-10 '>  
      <h1 className="text-3xl md:text-6xl font-bold flex leading-normal tracking-tighter">
      <TextChange/>
      </h1>
      <p className='text-sm md:text-2xl tracking-tight mt-4'>  
        I am a frontend developer who loves building websites that are simple, responsive, and easy to use. I work with React and Tailwind CSS to turn ideas into real projects. I enjoy learning new things and improving my skills to make better web experiences.
        </p>
        <button className='mt-5 md:md-10 text-white py-2 px-3 text-sm md:text-lg md:py-4 hover:opacity-90 duration-300 hover:scale-100 font-semibold rounded-3xl bg-[#465697]'>Contact Me</button>
      </div>
     <div>
  <img
    src={avatarImg}
    alt="Sneha Shrestha"
    className='w-64 rounded-2xl shadow-lg object-cover'
/>
</div>

    </div>
  )
}

export default Home
