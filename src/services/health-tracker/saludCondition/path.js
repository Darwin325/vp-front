import { basePath } from "../common/path";

const path = {
  getDiagnostcByUser: basePath.concat("/diagnostic-log"),
  getCities: "/cities",
  saveHealthCondition: basePath.concat("/health-conditions"),
  getAllHealthCondition: basePath.concat("/health-conditions"),
  detailHealthCondition: basePath.concat("/health-conditions"),
  saveFiles: basePath.concat("/health-conditions"),
  getEmployee: "/coreEmployees"
};
export { path };