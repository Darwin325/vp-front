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
    saveEmployeesIpt: basePath.concat('/ipt'),
    getEmployeesIpt: basePath.concat('/ipt/ges'),
}
export { path }