import AxiosPermisos  from './../../axiosPermisos'
import {
  path
} from './path'


async function getDiagnostics(id) {
  return await AxiosPermisos.get(`${path.getDiagnostics}/${id}`, true, 'v2')
}

async function getCalifications(id) {
  return await AxiosPermisos.get(`${path.getCalifications}/${id}/list`, true, 'v2')
}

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

async function editDiagnostic (data, id) {
  return await AxiosPermisos.postSendFile(`${path.editDiagnostic}/${id}`, true, data, 'v2')
}

async function detailDiagnostic (id) {
  return await AxiosPermisos.get(`${path.detailDiagnostic}/${id}/show`, true, 'v2')
}

async function saveQualification (data) {
  return await AxiosPermisos.postSendFile(`${path.saveQualification}`, true, data, 'v2')
}

async function editQualification (data, id) {
  return await AxiosPermisos.postSendFile(`${path.editQualification}/${id}`, true, data, 'v2')
}

async function detailQualification (id) {
  return await AxiosPermisos.get(`${path.detailQualification}/${id}`, true, 'v2')
}


export {
  getDiagnostics,
  getGroupDiagnostics,
  getDiagnosticsById,
  getInfoSelect,
  getCalifications,
  saveDiagnostic,
  saveQualification,
  editDiagnostic,
  editQualification,
  detailDiagnostic,
  detailQualification,
}