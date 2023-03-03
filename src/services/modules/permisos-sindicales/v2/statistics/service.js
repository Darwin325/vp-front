import AxiosPermisos  from '@/services/axiosPermisos'

import { paths } from './path'

// import {
//   map_query
// } from "@/core/functions/map-path-query";

async function getLaborUnions () {
  return await AxiosPermisos.get(paths.laborUnions, true, 'v2')
}

async function getLaborUnionsEmployee (id = 0) {
  const url = paths.laborUnions + '/' + id + '/employees'
  return await AxiosPermisos.get(url, true, 'v2')
}
export {
  getLaborUnions,
  getLaborUnionsEmployee
}