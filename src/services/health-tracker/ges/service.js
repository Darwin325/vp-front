import AxiosPermisos  from './../../axiosPermisos'

import {
  path
} from './path'

import {
  map_query
} from '@/core/functions/map-path-query'

async function storeGES (data = {}) {
  return await AxiosPermisos.post(path.store, true, data ,'v2')
}

async function uploadEmployees (data) {
  return await AxiosPermisos.post(`${path.uploadEmployees}/${1}`, true, data ,'v2', {
    headers: {
      'X-CSRF-TOKEN': '{{ csrf_token() }}'  // Incluir el token CSRF
    }
  })
}

async function indexEmployeesGES (id = 0, data = {}) {
  const url = path.get.concat(`/${id}${path.employees.concat(map_query(data))}`)
  return await AxiosPermisos.get(url, true, 'v2')
}

async function searchEmployeeByLocation (data) {
  let params = '?'
  if (data.search) {
    params += 'search=' + data.search + '&';
  }
  return await AxiosPermisos.get(path.employeesByLocation + params, true, 'v2');
}
//
// async function forgetManagerBlock (id = '')  {
//   return await AxiosPermisos.delete(`${path.forgetBlock}${id}`, true, 'v2')
// }

export {
  storeGES,
  indexEmployeesGES,
  searchEmployeeByLocation,
  uploadEmployees
}