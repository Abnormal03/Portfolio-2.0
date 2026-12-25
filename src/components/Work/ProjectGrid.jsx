import ProjectCard from './ProjectCard'

const ProjectGrid = ({ projects }) => (
    <div className='grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3'>
        {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
    </div>
)

export default ProjectGrid
