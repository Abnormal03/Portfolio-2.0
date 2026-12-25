import portfolioData from '../../data.json'
import ProjectGrid from './ProjectGrid'

const SelectedWorks = () => {
    const projects = portfolioData.projects.filter(project => project.section === 'featured')

    return (
        <section>
            <h2 className='mb-5 mt-10 text-4xl font-bold'>Selected Projects</h2>
            <ProjectGrid projects={projects} />
        </section>
    )
}

export default SelectedWorks
