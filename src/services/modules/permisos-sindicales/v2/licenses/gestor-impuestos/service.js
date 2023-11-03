import AxiosPermisos  from '@/services/axiosPermisos'

import { paths } from './path'
import { map_query } from '@/core/functions/map-path-query'

const getLicenses = async ({ data = {} }) => await AxiosPermisos.get(paths.licenses.concat(map_query(data)), true, 'v2')

export {
   getLicenses
}