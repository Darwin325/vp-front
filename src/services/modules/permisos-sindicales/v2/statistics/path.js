const root = '/permisos-sindicales/statistics'

const paths = {
  laborUnions: root.concat('/unions'),
  laborUnionsEmployees: root.concat('/unions/:union/employees'),
  laborUnionGraphicData: root.concat('/graphics-data'),
  laborUnionWorkerInformation: root.concat('/worker-information')

}

export { paths }