import AxiosPermisos  from '@/services/axiosPermisos'

import { paths } from './path'
import { map_query } from '@/core/functions/map-path-query'

async function getLicense (id = 0) {
  return await AxiosPermisos.get(paths.show.concat(`/${id}`), true, 'v2')
}

async function getTraceability (id = 0, data = {}) {
  return await AxiosPermisos.get(paths.licenses_by_business_partner.concat(`/${id}/traceability`).concat(map_query(data)), true, 'v2')
}

export {
   getLicense
    , getTraceability
}