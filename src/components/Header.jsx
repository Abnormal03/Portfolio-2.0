import { NavLink } from 'react-router-dom'
import { FaCodeBranch } from 'react-icons/fa6'
import { FiGrid, FiHome, FiUser } from 'react-icons/fi'

const navigationItems = [
    { label: 'Home', to: '/', icon: FiHome, end: true },
    { label: 'Projects', to: '/works', icon: FiGrid },
    { label: 'About', to: '/blog', icon: FiUser },
]

const Header = () => {
    const navStyle = ({ isActive }) => [
        'flex min-h-12 min-w-16 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg px-2 text-xs font-semibold transition-colors',
        'lg:min-h-0 lg:min-w-0 lg:flex-none lg:flex-row lg:gap-0 lg:rounded-none lg:px-0 lg:text-lg lg:underline lg:decoration-2 lg:underline-offset-10',
        isActive
            ? 'bg-primary-dark/15 text-primary-dark lg:bg-transparent lg:decoration-primary-dark'
            : 'text-gray-400 hover:bg-white/5 hover:text-white lg:decoration-transparent',
    ].join(' ')

    return (
        <header className='print-hidden sticky top-0 z-50 flex items-center justify-between gap-3 bg-neutral-dark p-3 text-lg text-primary-dark lg:gap-4 lg:px-10'>
            <NavLink to='/' aria-label='Abrham Teshome, home' className='flex items-center gap-2 font-bold text-xl sm:text-2xl'>
                <FaCodeBranch aria-hidden='true' />
                <span>PORTFOLIO</span>
            </NavLink>

            <nav aria-label='Primary navigation' className='mobile-nav fixed bottom-0 left-0 z-20 flex w-full items-center justify-center gap-1 border-t border-white/10 bg-neutral-dark px-3 py-1.5 shadow-[0_-8px_24px_rgba(0,0,0,0.22)] lg:relative lg:bottom-auto lg:left-auto lg:w-auto lg:gap-5 lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:shadow-none'>
                {navigationItems.map(({ label, to, icon: Icon, end }) => (
                    <NavLink key={label} className={navStyle} to={to} end={end}>
                        <Icon aria-hidden='true' className='size-4 lg:hidden' />
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            <NavLink
                to='/hireme'
                className={({ isActive }) => `min-h-10 min-w-fit rounded-3xl bg-linear-to-r from-secondary-dark to-primary-dark px-4 py-2 text-sm font-semibold text-neutral-dark transition hover:scale-105 hover:shadow-lg hover:shadow-primary-dark/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${isActive ? 'ring-2 ring-white/70' : ''}`}
            >
                Contact
            </NavLink>
        </header>
    )
}

export default Header
