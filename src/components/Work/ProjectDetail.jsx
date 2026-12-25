import { Link, useParams } from 'react-router-dom'
import { FaArrowLeft, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import portfolioData from '../../data.json'
import { getProjectImage } from './projectAssets'

const DetailSection = ({ title, children }) => (
    <section className='border-t border-white/10 py-7'>
        <h2 className='mb-3 text-2xl font-semibold text-white'>{title}</h2>
        {children}
    </section>
)

const ProjectDetail = () => {
    const { slug } = useParams()
    const project = portfolioData.projects.find(item => item.slug === slug)

    if (!project) {
        return (
            <main className='min-h-[70vh] bg-neutral-dark px-5 py-20 text-white'>
                <div className='mx-auto max-w-4xl'>
                    <h1 className='mb-4 text-3xl font-bold'>Project not found</h1>
                    <Link className='text-ternary-dark underline underline-offset-4' to='/works'>Back to projects</Link>
                </div>
            </main>
        )
    }

    const { caseStudy } = project

    return (
        <main className='min-h-screen bg-linear-to-br from-neutral-dark/90 to-neutral-dark px-5 py-10 text-white lg:px-10'>
            <article className='mx-auto max-w-4xl'>
                <Link to='/works' className='mb-8 inline-flex items-center gap-2 text-gray-300 hover:text-ternary-dark'>
                    <FaArrowLeft aria-hidden='true' /> All projects
                </Link>

                <header className='mb-8'>
                    <p className='mb-3 text-sm text-secondary-dark'>{project.type} · {project.year || 'Recent'} · {project.status}</p>
                    <h1 className='mb-5 text-4xl font-bold leading-tight md:text-6xl'>{project.title}</h1>
                    <p className='max-w-3xl text-lg leading-8 text-gray-300'>{project.description}</p>
                </header>

                {project.image && (
                    <figure className='mb-8'>
                        <img
                            src={getProjectImage(project.image)}
                            alt={project.imageAlt || `${project.shortTitle} cover image`}
                            className='max-h-[32rem] w-full rounded-xl border border-white/10 bg-white/5 object-cover'
                        />
                    </figure>
                )}

                {project.stack.length > 0 && (
                    <div className='mb-8 flex flex-wrap gap-2'>
                        {project.stack.map(technology => (
                            <span key={technology} className='rounded-full bg-primary-dark/15 px-3 py-1.5 text-sm text-gray-100'>
                                {technology}
                            </span>
                        ))}
                    </div>
                )}

                <div className='mb-8 flex flex-wrap gap-4'>
                    {project.liveUrl && (
                        <a href={project.liveUrl} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 rounded-lg bg-primary-dark px-4 py-3 font-semibold hover:bg-primary-dark/80'>
                            Visit live project <FaExternalLinkAlt aria-hidden='true' />
                        </a>
                    )}
                    {project.repositoryUrl && (
                        <a href={project.repositoryUrl} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 font-semibold hover:border-ternary-dark hover:text-ternary-dark'>
                            Source code <FaGithub aria-hidden='true' />
                        </a>
                    )}
                </div>


                <DetailSection title='The problem'>
                    <p className='leading-7 text-gray-300'>{caseStudy.problem}</p>
                </DetailSection>
                <DetailSection title='My role'>
                    <p className='leading-7 text-gray-300'>{caseStudy.role}</p>
                </DetailSection>
                <DetailSection title='Key technical decisions'>
                    <ul className='list-disc space-y-2 pl-5 leading-7 text-gray-300'>
                        {caseStudy.decisions.map(decision => <li key={decision}>{decision}</li>)}
                    </ul>
                </DetailSection>
                <DetailSection title='Working outcomes'>
                    <ul className='list-disc space-y-2 pl-5 leading-7 text-gray-300'>
                        {caseStudy.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}
                    </ul>
                </DetailSection>
            </article>
        </main>
    )
}

export default ProjectDetail
