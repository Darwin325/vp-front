const root = '/permisos-sindicales/statistics'

const paths = {
  laborUnions: root.concat('/unions'),
  laborUnionsEmployees: root.concat('/unions/:union/employees'),
}

export { paths }