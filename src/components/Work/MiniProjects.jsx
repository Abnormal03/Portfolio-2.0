import portfolioData from '../../data.json'
import ProjectGrid from './ProjectGrid'

const MiniProjects = () => {
    const projects = portfolioData.projects.filter(project => project.section === 'mini')

    return (
        <section className='my-16'>
            <h2 className='mb-5 text-3xl font-bold'>More Projects</h2>
            <ProjectGrid projects={projects} />
        </section>
    )
}

export default MiniProjects
