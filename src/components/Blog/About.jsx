import portfolioImage from '../../assets/portfolioImage.png'

const About = () => (
    <section className='mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:px-10 lg:py-12'>
        <div>
            <p className='mb-4 text-sm font-semibold tracking-wide text-ternary-dark'>ABOUT ME</p>
            <h1 className='mb-5 max-w-3xl text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl xl:text-7xl'>
                About <span className='bg-linear-to-r from-primary-dark to-secondary-dark bg-clip-text text-transparent'>me</span>
            </h1>
            <p className='max-w-2xl text-lg leading-8 text-gray-300 sm:text-xl'>
                I&apos;m an Information Systems student building practical web and Android apps for local businesses and communities.
            </p>
        </div>

        <div className='mx-auto w-full max-w-md lg:max-w-none'>
            <img
                src={portfolioImage}
                alt='Black-and-white portrait of Abrham wearing a suit'
                className='aspect-[4/5] max-h-[32rem] w-full rounded-3xl object-cover object-top shadow-2xl shadow-black/30 sm:max-h-[38rem] lg:max-h-[44rem]'
                fetchPriority='high'
            />
        </div>
    </section>
)

export default About
