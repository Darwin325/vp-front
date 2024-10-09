import { basePath } from "../common/path";

const path = {
  getAllActivities: basePath.concat("/iper"),
  createActivity: basePath.concat("/iper/activities"),
  editActivity: basePath.concat("/iper/activities"),
  getDangers: basePath.concat("/iper/dangers"),
  getRisksByDanger: basePath.concat("/iper/dangers"),
  getKinney: basePath.concat("/iper/kinney-method"),
  getAreaDetail: basePath.concat("/iper/area"),
  saveIper: basePath.concat("/iper"),
  updateIper: basePath.concat("/iper"),
  getIper: basePath.concat("/iper"),
  getAreaActivities: basePath.concat("/iper/areas/with-activities"),
  getPositionByArea: "/positions/area",
};
export { path };

// {
//   // requerido
//   "area_id": "1",
//   "position_id": "42610",
//   "danger_risk_id": "1",
//   "activity_id": "1",
//   "contractors": 2,
//   "source_of_danger": "Fuente generadora del peligro",

// // opcional
//   "with_mitigation": {
//     "probability": "3",
//     "frequency": "6",
//     "impact": "3",
//     "risk_description": "Descripción del riesgo con mitigación"
//   },

//   "source_control": "Control en la funete generadora del peligro",
//   "environment_control": "Control en el entorno",
//   "individual_control": "Control en la persona",

//   "without_mitigation": {
//     "probability": "6",
//     "frequency": "2",
//     "impact": "15",
//     "risk_residual_description": "Descripción del riesgo residual"
//   },

// // se calcula solo
//   "mitigation_classification": "Riesgo posible",
//   "mitigation_without_classification": "Riesgo substancial",
// }