import AxiosPermisos  from './../../axiosPermisos'
import {
  path
} from './path'

async function getGroupDiagnostics (data = {}) {
  return await AxiosPermisos.get(`${path.getGroupDiagnostics}`, true, 'v2', data);
}

async function getDiagnosticsById (id) {
  return await AxiosPermisos.get(`${path.getDiagnosticsById}/${id}`, true, 'v2')
}


export {
  getGroupDiagnostics,
  getDiagnosticsById,
}