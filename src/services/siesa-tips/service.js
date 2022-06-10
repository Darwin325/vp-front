import AxiosPermisos  from './../axiosPermisos'
import { path } from './path'

const API_VERSION = process.env.API_VERSION

async function postUploadFile (file = {}) {
  return await AxiosPermisos.post(`${path.upload_file}`, true, file)
}

async function postDownloadFile (file_id = "") {
  return await AxiosPermisos.post(`${path.download_file}/${file_id}`, true, null, API_VERSION ?? 'v1', 'arraybuffer')
}

async function getGetFiles (query = {}) {
  let url = path.get_files
  if (Object.keys(query).length > 0) {
    for (const [key, value] of Object.entries(query)) { url = url.concat(`?${key}=${value}&`) }
    url = url.slice(0,-1)
  }
  return await AxiosPermisos.get(`${url}`, true)
}

export {
  postUploadFile,
  postDownloadFile,
  getGetFiles
}