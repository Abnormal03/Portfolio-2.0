import { Link } from 'react-router-dom'
import portfolioImage from '../../assets/portfolioImage.png'
import portfolioData from '../../data.json'

const Intro = () => {
    const { profile } = portfolioData

    return (
        <section className='mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-10 lg:py-12'>
            <div>
                <div className='mb-4 inline-flex items-center gap-2 rounded-full bg-primary-dark/20 px-3 py-1.5 text-white'>
                    <span aria-hidden='true' className='size-2.5 rounded-full bg-ternary-dark motion-safe:animate-pulse' />
                    <p className='text-xs font-semibold tracking-wide sm:text-sm'>{profile.availability.toUpperCase()}</p>
                </div>
                <h1 className='mb-5 max-w-3xl text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl'>
                    Hi, I&apos;m <span className='bg-linear-to-r from-primary-dark to-secondary-dark bg-clip-text text-transparent'>Abrham</span>.
                    <span className='mt-2 block'>Web and Android Developer.</span>
                </h1>
                <p className='mb-3 text-xl font-semibold leading-8 text-white sm:text-2xl'>
                    I build responsive web apps designed to scale as your user base grows.
                </p>
                <p className='mb-6 max-w-2xl leading-7 text-gray-300'>
                    As an Information Systems student, I build web and Android apps that make everyday services easier to use for local businesses and communities.
                </p>

                <div className='flex flex-wrap gap-3'>
                    <Link to='/works' className='rounded-full bg-linear-to-r from-secondary-dark to-primary-dark px-5 py-2.5 font-semibold text-neutral-dark transition hover:scale-105 hover:shadow-lg hover:shadow-primary-dark/40'>
                        View projects
                    </Link>
                    <Link to='/blog' className='rounded-full border border-white/25 px-5 py-2.5 font-semibold text-white transition hover:border-white/60 hover:bg-white/5'>
                        About me
                    </Link>
                    <Link to='/resume' className='rounded-full border border-secondary-dark px-5 py-2.5 font-semibold text-white transition hover:bg-secondary-dark/15'>
                        View résumé
                    </Link>
                </div>

                <div className='mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-gray-200'>
                    <a href={profile.github} target='_blank' rel='noreferrer' className='underline decoration-primary-dark underline-offset-4 hover:text-ternary-dark'>GitHub</a>
                    <a href={profile.linkedin} target='_blank' rel='noreferrer' className='underline decoration-primary-dark underline-offset-4 hover:text-ternary-dark'>LinkedIn</a>
                    <a href={`mailto:${profile.email}`} className='underline decoration-primary-dark underline-offset-4 hover:text-ternary-dark'>Email</a>
                </div>
            </div>

            <div className='mx-auto w-full max-w-md lg:max-w-none'>
                <img
                    src={portfolioImage}
                    alt='Black-and-white portrait of a person wearing a suit'
                    className='aspect-[4/5] max-h-[32rem] w-full rounded-3xl object-cover object-top shadow-2xl shadow-black/30 sm:max-h-[38rem] lg:max-h-[44rem]'
                    fetchPriority='high'
                />
            </div>
        </section>
    )
}

export default Intro
