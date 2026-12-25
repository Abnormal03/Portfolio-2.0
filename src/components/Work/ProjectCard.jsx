import { Link } from 'react-router-dom'
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import { getProjectImage } from './projectAssets'

const ProjectCard = ({ project }) => (
    <article className='group overflow-hidden rounded-xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-primary-dark/60'>
        <div className='relative h-56 overflow-hidden bg-linear-to-br from-primary-dark/30 via-neutral-dark to-secondary-dark/20'>
            {project.image && (
                <img
                    src={getProjectImage(project.image)}
                    alt={project.imageAlt || `${project.shortTitle} cover image`}
                    className='h-full w-full object-cover transition duration-500 group-hover:scale-105'
                    loading='lazy'
                />
            )}
            <div className='absolute inset-0 bg-linear-to-t from-neutral-dark via-neutral-dark/10 to-transparent' />
            <span className='absolute right-3 top-3 rounded-full bg-neutral-dark/80 px-3 py-1 text-xs text-ternary-dark'>
                {project.status}
            </span>
        </div>
        <div className='p-5'>
            <p className='mb-2 text-sm text-secondary-dark'>{project.type} · {project.year || 'Recent'}</p>
            <h2 className='mb-2 text-xl font-bold text-white'>{project.title}</h2>
            <p className='mb-4 min-h-16 text-sm leading-6 text-gray-300'>{project.description}</p>
            {project.stack.length > 0 && (
                <div className='mb-4 flex flex-wrap gap-1.5' aria-label='Technology stack'>
                    {project.stack.slice(0, 4).map(technology => (
                        <span key={technology} className='rounded bg-white/10 px-2 py-1 text-xs text-gray-200'>{technology}</span>
                    ))}
                </div>
            )}
            <div className='flex flex-wrap items-center gap-3'>
                <Link
                    to={`/works/${project.slug}`}
                    className='inline-flex items-center gap-2 rounded-lg bg-primary-dark px-3 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                >
                    Read case study <FaArrowRight aria-hidden='true' />
                </Link>
                {project.liveUrl && (
                    <a
                        href={project.liveUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-2 px-2 py-2 text-sm text-gray-200 underline decoration-white/30 underline-offset-4 hover:text-ternary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                    >
                        Live project <FaExternalLinkAlt aria-hidden='true' />
                    </a>
                )}
                {project.repositoryUrl && (
                    <a
                        href={project.repositoryUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-2 px-2 py-2 text-sm text-gray-200 underline decoration-white/30 underline-offset-4 hover:text-ternary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
                    >
                        Source code <FaExternalLinkAlt aria-hidden='true' />
                    </a>
                )}
                {!project.liveUrl && !project.repositoryUrl && (
                    <span className='text-xs text-gray-400'>Project links unavailable</span>
                )}
            </div>
        </div>
    </article>
)

export default ProjectCard
