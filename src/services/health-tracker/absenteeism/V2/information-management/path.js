import {
    basePath
} from '../../../common/path'

const base = basePath.concat('/information-management')

const path = {
    operations: base.concat('/operations')
    ,sites: base.concat('/sites')
    ,reasonNames: base.concat('/reason-names')
}

export {
    path
    ,base
}