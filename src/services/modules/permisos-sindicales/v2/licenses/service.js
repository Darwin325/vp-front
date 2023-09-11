import AxiosPermisos  from '@/services/axiosPermisos'

import { paths } from './path'

async function getLicense (id = 0) {
  return await AxiosPermisos.get(paths.show.concat(`/${id}`), true, 'v2')
}

export {
  getLicense
}