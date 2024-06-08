import {
 basePath
} from '../common/path'

const path = {
    index: basePath.concat('/ges'),
    get: basePath.concat('/ges'),
    store: basePath.concat('/ges'),
    edit: basePath.concat('/ges/update'),
    forget: basePath.concat('/ges'),
    employees: '/employees',
    employeesByLocation: basePath.concat('/employee/by-location'),
    uploadEmployees: basePath.concat('/ges/upload-ges-file'),
}
export { path }