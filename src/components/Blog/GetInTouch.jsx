import React from 'react'
import { FaRegMessage } from "react-icons/fa6";
import { Link } from 'react-router-dom';

const GetInTouch = () => {
    return (
        <div className='w-full bg-primary-dark/10 p-5 rounded-xl flex flex-col items-center gap-5 animate-swipe delay-150'>
            <h2 className='font-bold text-5xl lg:text-7xl max-w-190 text-center'>Let&apos;s build something <span className='bg-linear-to-r from-primary-dark to-secondary-dark bg-clip-text text-transparent'>extraordinary</span> together</h2>
            <div className='flex flex-col gap-5 lg:flex-row items-center lg:gap-10 '>
                <Link to='/hireme' className='rounded-3xl bg-linear-to-r from-secondary-dark to-primary-dark px-4 py-2 text-neutral-dark transition hover:shadow-lg hover:shadow-primary-dark/40'>Get in touch</Link>
                <a href='mailto:abrhamteshe321@gmail.com' className='flex items-center gap-2 text-gray-300'><FaRegMessage aria-hidden='true' className='text-ternary-dark' /> abrhamteshe321@gmail.com</a>
            </div>
        </div>
    )
}

export default GetInTouch
