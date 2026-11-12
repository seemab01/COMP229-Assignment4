// Education page: qualifications come from the database (/api/qualifications)
import CrudPage from '../components/CrudPage'
import { qualificationApi } from '../api/api'

function Education() {
  return <CrudPage title="Education" singular="Qualification" api={qualificationApi} layout="list" />
}

export default Education
