import { basePath } from "../common/path";

const path = {
  getDiagnostcByUser: basePath.concat("/diagnostic-log"),
  getCities: "/cities",
  saveHealthCondition: basePath.concat("/health-conditions"),
  getAllHealthCondition: basePath.concat("/health-conditions"),
  detailHealthCondition: basePath.concat("/health-conditions"),
  saveFiles: basePath.concat("/health-conditions"),
  getAllBodyParts: basePath.concat("/health-conditions/body/parts"),
  saveMorbidity: basePath.concat("/health-conditions/morbidity"),
  saveAuthorization: basePath.concat("/health-conditions/authorization/:email/:doctor_name"),
  verifyAuthorization: basePath.concat("/health-conditions/morbidity/:code/is-authorized "),
  getMorbidity: basePath.concat("/health-conditions/morbidity/:id"),
  getEmployee: "/coreEmployees"
};
export { path };