// Projects page: projects come from the database (/api/projects)
import CrudPage from '../components/CrudPage'
import { projectApi } from '../api/api'

function Projects() {
  return <CrudPage title="My Projects" singular="Project" api={projectApi} layout="cards" />
}

export default Projects
