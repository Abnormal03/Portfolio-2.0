import portfolioData from '../../data.json'
import ProjectGrid from './ProjectGrid'

const SchoolProjects = () => {
    const projects = portfolioData.projects.filter(project => project.section === 'academic')

    return (
        <section>
            <h2 className='mb-5 text-3xl font-bold'>Academic Projects</h2>
            <ProjectGrid projects={projects} />
        </section>
    )
}

export default SchoolProjects
