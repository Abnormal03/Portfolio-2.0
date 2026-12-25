import { FaRegCopyright } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

const Footer = () => (
    <footer className='print-hidden border-t border-white/10 bg-neutral-dark px-5 pb-14 pt-6 text-gray-400 sm:pb-16 lg:px-10 lg:pb-6'>
        <div className='mx-auto flex max-w-7xl flex-col items-center gap-5 md:flex-row md:justify-between'>
            <p className='flex items-center gap-1 text-sm'>
                <FaRegCopyright aria-hidden='true' /> 2026 Abrham Teshome
            </p>
            <div className='flex flex-col items-center gap-4 sm:flex-row sm:gap-6'>
                <a href='mailto:abrhamteshe321@gmail.com' className='font-medium text-white underline decoration-primary-dark underline-offset-4 hover:text-ternary-dark'>
                    abrhamteshe321@gmail.com
                </a>
                <Link to='/hireme' className='font-semibold text-primary-dark hover:text-ternary-dark'>Contact</Link>
                <Link to='/resume' className='font-semibold text-primary-dark hover:text-ternary-dark'>Résumé</Link>
                <nav aria-label='Social links' className='flex gap-4 text-primary-dark'>
                    <a href='https://github.com/Abnormal03' target='_blank' rel='noreferrer' className='hover:text-ternary-dark'>GitHub</a>
                    <a href='https://www.linkedin.com/in/abrham-teshome-ea6203' target='_blank' rel='noreferrer' className='hover:text-ternary-dark'>LinkedIn</a>
                    <a href='https://t.me/NormalAb321' target='_blank' rel='noreferrer' className='hover:text-ternary-dark'>Telegram</a>
                    <a href='https://www.instagram.com/abn_ormal321/' target='_blank' rel='noreferrer' className='hover:text-ternary-dark'>Instagram</a>
                </nav>
            </div>
        </div>
    </footer>
)

export default Footer
