import portfolioData from '../data.json'

const Resume = () => {
    const { profile, projects } = portfolioData
    const selectedProjects = ['betoch-rentals', 'gym-booking-management', 'tech-gear', 'stock-pulse']
        .map(slug => projects.find(project => project.slug === slug))
        .filter(Boolean)

    return (
        <main className='resume-page min-h-screen bg-neutral-dark px-4 py-8 text-gray-100 sm:px-8'>
            <div className='resume-paper mx-auto max-w-4xl rounded-xl bg-white p-6 text-slate-900 shadow-2xl sm:p-10'>
                <div className='mb-6 flex flex-wrap items-center justify-between gap-3 print-hidden'>
                    <a href='/' className='text-sm text-slate-600 underline underline-offset-4 hover:text-primary-dark'>Back to portfolio</a>
                    <button
                        type='button'
                        onClick={() => window.print()}
                        className='rounded-lg bg-primary-dark px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-dark'
                    >
                        Print / Save as PDF
                    </button>
                </div>

                <header className='border-b-2 border-primary-dark pb-5'>
                    <h1 className='text-4xl font-bold tracking-tight text-slate-950'>{profile.name}</h1>
                    <p className='mt-1 text-xl font-semibold text-primary-dark'>{profile.title}</p>
                    <p className='mt-3 max-w-2xl leading-6 text-slate-700'>{profile.summary}</p>
                    <div className='mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-700'>
                        <span>{profile.location}</span>
                        <a className='underline underline-offset-2' href={`mailto:${profile.email}`}>{profile.email}</a>
                        <a className='underline underline-offset-2' href={profile.portfolio} target='_blank' rel='noreferrer'>Portfolio</a>
                        <a className='underline underline-offset-2' href={profile.github} target='_blank' rel='noreferrer'>GitHub</a>
                        <a className='underline underline-offset-2' href={profile.linkedin} target='_blank' rel='noreferrer'>LinkedIn</a>
                    </div>
                    <p className='mt-3 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-800'>
                        {profile.availability}
                    </p>
                </header>

                <section className='resume-section mt-6'>
                    <h2 className='mb-2 text-sm font-bold uppercase tracking-[0.16em] text-primary-dark'>Education</h2>
                    <p className='font-semibold text-slate-900'>{profile.education}</p>
                </section>

                <section className='resume-section mt-6'>
                    <h2 className='mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary-dark'>Technical Skills</h2>
                    <div className='grid gap-2 sm:grid-cols-2'>
                        {profile.skillGroups.map(group => (
                            <p key={group.name} className='text-sm leading-6 text-slate-700'>
                                <span className='font-semibold text-slate-900'>{group.name}: </span>
                                {group.skills.join(', ')}
                            </p>
                        ))}
                    </div>
                </section>

                <section className='resume-section mt-6'>
                    <h2 className='mb-3 text-sm font-bold uppercase tracking-[0.16em] text-primary-dark'>Selected Projects</h2>
                    <div className='grid gap-4 sm:grid-cols-2'>
                        {selectedProjects.map(project => (
                            <article key={project.slug} className='rounded-lg border border-slate-200 p-4'>
                                <div className='flex flex-wrap items-baseline justify-between gap-x-2'>
                                    <h3 className='font-bold text-slate-950'>{project.shortTitle}</h3>
                                    <span className='text-xs text-slate-500'>{project.year} · {project.status}</span>
                                </div>
                                <p className='mt-1 text-sm leading-5 text-slate-700'>{project.description}</p>
                                {project.stack.length > 0 && <p className='mt-2 text-xs font-medium text-slate-600'>{project.stack.join(' · ')}</p>}
                                <div className='mt-2 flex flex-wrap gap-3 text-xs font-semibold text-primary-dark'>
                                    <a href={`/works/${project.slug}`} className='underline underline-offset-2'>Case study</a>
                                    {project.liveUrl && <a href={project.liveUrl} target='_blank' rel='noreferrer' className='underline underline-offset-2'>Live project</a>}
                                    {project.repositoryUrl && <a href={project.repositoryUrl} target='_blank' rel='noreferrer' className='underline underline-offset-2'>Source code</a>}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className='resume-section mt-6 border-t border-slate-200 pt-5'>
                    <h2 className='mb-2 text-sm font-bold uppercase tracking-[0.16em] text-primary-dark'>Engineering Evidence</h2>
                    <ul className='list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700'>
                        {profile.verifiedEvidence.map(item => <li key={item}>{item}</li>)}
                    </ul>
                </section>
            </div>
        </main>
    )
}

export default Resume
