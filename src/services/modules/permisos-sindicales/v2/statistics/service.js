import AxiosPermisos  from '@/services/axiosPermisos'

import { paths } from './path'

import {
  map_query
} from "@/core/functions/map-path-query";

async function getLaborUnions () {
  return await AxiosPermisos.get(paths.laborUnions, true, 'v2')
}

async function getLaborUnionsEmployee (id = 0) {
  const url = paths.laborUnions + '/' + id + '/employees'
  return await AxiosPermisos.get(url, true, 'v2')
}
async function getLaborUnionGraphicData (dataGraphic) {
  console.log(dataGraphic)
  const url = paths.laborUnionGraphicData.concat(map_query(dataGraphic))
  console.log(url)
  return await AxiosPermisos.get(url, true, 'v2')
}
async function getUnionWorkerInformation (dataWorker) {
  const url = paths.laborUnionWorkerInformation+"?labor_union="+dataWorker[0]+"&start_period="+dataWorker[1]+"&end_period="+dataWorker[2]+"&employee="+dataWorker[3]
  return await AxiosPermisos.get(url, true, 'v2')
}


export {
  getLaborUnions,
  getLaborUnionsEmployee,
  getLaborUnionGraphicData,
  getUnionWorkerInformation
}