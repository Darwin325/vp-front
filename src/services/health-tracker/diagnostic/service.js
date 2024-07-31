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

async function getInfoSelect (code) {
  return await AxiosPermisos.get(`${path.getInfoSelect}`, true, 'v2', { code })
}

async function saveDiagnostic (data) {
  return await AxiosPermisos.postSendFile(`${path.saveDiagnostic}`, true, data, 'v2')
}


export {
  getGroupDiagnostics,
  getDiagnosticsById,
  getInfoSelect,
  saveDiagnostic,
}