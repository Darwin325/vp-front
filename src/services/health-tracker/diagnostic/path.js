import {
  basePath
 } from '../common/path'
 
 const path = {
   getDiagnostics: basePath.concat('/diagnostic-log'),
   getGroupDiagnostics: basePath.concat('/absenteeism/groups-diagnostics'),
   getDiagnosticsById: basePath.concat('/absenteeism/diagnostics'),
   getInfoSelect: basePath.concat('/info-selects'),
   getCalifications: basePath.concat('/qualification-detail'),
   saveDiagnostic: basePath.concat('/diagnostic-log'),
   saveQualification: basePath.concat('/qualification-detail'),
 }
 export { path }