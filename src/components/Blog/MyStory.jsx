import portfolioData from '../../data.json'

const MyStory = () => {
    const { profile } = portfolioData

    return (
        <section className='border-t border-white/10 bg-neutral-dark px-5 py-12 sm:px-8 lg:px-10 lg:py-16'>
            <div className='mx-auto grid w-full max-w-7xl gap-8 md:grid-cols-[0.8fr_1.2fr] lg:gap-16'>
                <div>
                    <p className='text-sm font-semibold text-ternary-dark'>MY BACKGROUND</p>
                    <h2 className='mt-2 max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl'>A path into building software</h2>
                </div>

                <div>
                    <div className='flex flex-col gap-5 leading-7 text-gray-300'>
                        <p>I didn&apos;t begin with a clear plan. In pre-engineering, I first imagined becoming a software engineer because my friends did. When I learned how limited entry to the software department was, I chose Information Systems instead.</p>
                        <p>That choice became a better fit than I expected. I found a field where I could connect technology with practical needs, and started building projects to learn how software works from the interface through to the backend.</p>
                        <p>Now I work on full-stack web applications, mobile projects with React Native, and tools that help people turn information into action. I&apos;m still learning, and I enjoy making each project more useful and easier to use.</p>
                    </div>

                    <dl className='mt-8 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2'>
                        <div>
                            <dt className='text-xs font-semibold tracking-wide text-ternary-dark'>LOCATION</dt>
                            <dd className='mt-1 text-sm text-white'>{profile.location}</dd>
                        </div>
                        <div>
                            <dt className='text-xs font-semibold tracking-wide text-ternary-dark'>AVAILABILITY</dt>
                            <dd className='mt-1 flex items-center gap-2 text-sm text-white'>
                                <span aria-hidden='true' className='size-2 rounded-full bg-ternary-dark' />
                                {profile.availability}
                            </dd>
                        </div>
                    </dl>
                </div>
            </div>
        </section>
    )
}

export default MyStory
