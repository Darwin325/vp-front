import useCreate from "./create";
import useView from "./view"
import useEdit from "./edit"
import useEvaluate from "./evaluate"
import usHistory from "./history"

const useProcess = () => {
  return { useView, useCreate, useEdit,useEvaluate, usHistory };
};

export default useProcess;