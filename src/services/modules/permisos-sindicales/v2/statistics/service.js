import AxiosPermisos  from '@/services/axiosPermisos'

import { path } from './path'

// import {
//   map_query
// } from "@/core/functions/map-path-query";

async function getLaborUnions () {
  return await AxiosPermisos.get(path.laborUnions, true, 'v2')
}

export {
  getLaborUnions,
}