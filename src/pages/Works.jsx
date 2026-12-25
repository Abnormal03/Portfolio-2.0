import MiniProjects from '../components/Work/MiniProjects'
import SelectedWorks from '../components/Work/SelectedWorks'
import SchoolProjects from '../components/Work/SchoolProjects'

const Works = () => (
    <main className='w-full flex-1 bg-linear-to-br from-neutral-dark/90 to-neutral-dark text-white'>
        <div className='mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10 lg:py-12'>
            <header className='max-w-3xl'>
                <p className='text-sm font-semibold tracking-wide text-ternary-dark'>SELECTED WORK</p>
                <h1 className='mt-2 text-4xl font-bold sm:text-5xl'>Projects</h1>
                <p className='mt-4 leading-7 text-gray-300'>Web, mobile, and academic projects I&apos;ve worked on. Each case study shares the problem, decisions, and outcomes behind the work.</p>
            </header>
            <SelectedWorks />
            <MiniProjects />
            <SchoolProjects />
        </div>
    </main>
)

export default Works
