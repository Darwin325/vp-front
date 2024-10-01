import { basePath } from "../common/path";

const path = {
  getAllActivities: basePath.concat("/iper/activities"),
  createActivity: basePath.concat("/iper/activities"),
  editActivity: basePath.concat("/iper/activities"),
  getDangers: basePath.concat("/iper/dangers"),
  getRisksByDanger: basePath.concat("/iper/dangers"),
  getKinney: basePath.concat("/iper/kinney-method"),
  getPositionByArea: "/positions/area",
};
export { path };
