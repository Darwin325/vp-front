import AxiosPermisos  from './../axiosPermisos'

import {
  path
} from './path'


async function validate () {
  return await AxiosPermisos.get(path.validate, true)
}

export {
  validate
}