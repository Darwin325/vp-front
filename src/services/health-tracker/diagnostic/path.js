import {
  basePath
 } from '../common/path'
 
 const path = {
   getGroupDiagnostics: basePath.concat('/absenteeism/groups-diagnostics'),
   getDiagnosticsById: basePath.concat('/absenteeism/diagnostics'),
   getInfoSelect: basePath.concat('/info-selects'),
   saveDiagnostic: basePath.concat('/diagnostic-log'),
 }
 export { path }