import {
  basePath
 } from '../common/path'
 
 const path = {
   getGroupDiagnostics: basePath.concat('/absenteeism/groups-diagnostics'),
   getDiagnosticsById: basePath.concat('/absenteeism/diagnostics'),
   getInfoSelect: basePath.concat('/info-selects'),
 }
 export { path }