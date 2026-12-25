import { FaJava, FaRobot } from 'react-icons/fa6'
import { SiCplusplus, SiDocker, SiDotnet, SiExpress, SiGit, SiGithub, SiJavascript, SiMongodb, SiNodedotjs, SiPostgresql, SiPrisma, SiReact } from 'react-icons/si'
import { TbBrandCSharp, TbBrandReactNative } from 'react-icons/tb'
import portfolioData from '../../data.json'

const skillIcons = {
    'JavaScript': SiJavascript,
    'React': SiReact,
    'Node.js': SiNodedotjs,
    'Express': SiExpress,
    'PostgreSQL': SiPostgresql,
    'MongoDB': SiMongodb,
    'Prisma': SiPrisma,
    'React Native': TbBrandReactNative,
    'Java': FaJava,
    'C#': TbBrandCSharp,
    '.NET Framework': SiDotnet,
    'C++': SiCplusplus,
    'Git': SiGit,
    'GitHub': SiGithub,
    'Docker': SiDocker,
    'AI agent development': FaRobot,
}

const More = () => {
    const { skillGroups } = portfolioData.profile

    return (
        <section className='border-t border-white/10 bg-neutral-dark px-5 py-12 text-white sm:px-8 lg:px-10 lg:py-16'>
            <div className='mx-auto max-w-7xl'>
                <div className='mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
                    <div>
                        <p className='text-sm font-semibold text-ternary-dark'>Expertise</p>
                        <h2 className='mt-1 text-3xl font-bold sm:text-4xl'>Tools I work with</h2>
                    </div>
                    <p className='max-w-xl leading-6 text-gray-300'>I use these technologies to build web and mobile apps, backend APIs, and AI-powered tools.</p>
                </div>

                <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4'>
                    {skillGroups.map(group => (
                        <article key={group.name} className='rounded-xl border border-white/10 bg-white/5 p-4'>
                            <h3 className='mb-3 font-semibold text-white'>{group.name}</h3>
                            <ul className='flex flex-wrap gap-2'>
                                {group.skills.map(skill => {
                                    const Icon = skillIcons[skill]

                                    return (
                                        <li key={skill} className='inline-flex items-center gap-2 rounded-lg bg-primary-dark/15 px-2.5 py-1.5 text-sm text-gray-100'>
                                            {Icon && <Icon aria-hidden='true' className='text-primary-dark' />}
                                            {skill}
                                        </li>
                                    )
                                })}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default More
