import React from 'react'
import Intro from '../components/home/Intro'
import More from '../components/home/More'

const Home = () => {
    return (
        <main className='w-full flex-1 text-gray-300 bg-linear-to-br from-neutral-dark/90 to-neutral-dark'>
            <Intro />
            <More />
        </main>
    )
}

export default Home
