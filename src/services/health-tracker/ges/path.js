const root = '/health-tracker'

const path = {
    index: root.concat('/ges'),
    get: root.concat('/ges'),
    store: root.concat('/ges'),
    edit: root.concat('/ges'),
    forget: root.concat('/ges'),
    employees: '/employees',
    employeesByLocation: root.concat('/employee/by-location')
}
export { path }