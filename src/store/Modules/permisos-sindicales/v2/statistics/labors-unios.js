import {
  getLaborUnions,
  getLaborUnionsEmployee,
  getLaborUnionGraphicData,
  getUnionWorkerInformation
  ,getDownloadReportService
} from '@/services/modules/permisos-sindicales/v2/statistics/service'

const state = () => ({
  laborUnions:[],
  employees: [],
  laborGraphicsData: [],
  laborWorkerInformation: []
  ,downloadReport: []
})

const mutations = {
  SET_LABOR_UNIONS (state, laborUnions) {
    state.laborUnions = laborUnions
  },
  SET_LABOR_UNIONS_EMPLOYEE (state, employee = []) {
    state.employees = employee
  },
  SET_LABOR_GRAPHICS_DATA (state, graphic = []) {
    state.laborGraphicsData = graphic
  },
  SET_LABOR_WORKER_INFORMATION (state, workerInformation = []) {
    state.laborWorkerInformation = workerInformation
  }
  ,SET_LABOR_DOWNLOAD_REPORT (state, result ) {
    state.downloadReport = result
  }
  ,SET_CLEAR_FILTERS (state)
  {
    state.employees = []
    state.laborWorkerInformation = []
    state.laborGraphicsData = []
  }
}

const actions = {
  async getTest({commit}) {
    const { result } = await getLaborUnions()
    commit('SET_LABOR_UNIONS', result)
  },
  async getTestEmployee({commit}, id) {
    const { result } = await getLaborUnionsEmployee(id)
    commit('SET_LABOR_UNIONS_EMPLOYEE', result)
  },
  async getLaborGraphicData({commit},dataGraphic) {
    const { result } = await getLaborUnionGraphicData(dataGraphic)
    commit('SET_LABOR_GRAPHICS_DATA', result)
  },
  async getWorkerInformation({commit},dataWorker) {
    const { result } = await getUnionWorkerInformation(dataWorker)
    commit('SET_LABOR_WORKER_INFORMATION', result)
  }

  ,async getDownloadReport({commit}, data = {}) {
    const { result } = await getDownloadReportService(data)
    commit('SET_LABOR_DOWNLOAD_REPORT', result)
  }
  ,clearFilters ({commit})
  {
    commit('SET_CLEAR_FILTERS')
  }
}

const getters = {
  getLaborUnions: (state) => { return state.laborUnions },
  getEmployees: (state) => { return state.employees },
  getGraphicDataUnion: (state) => { return state.laborGraphicsData },
  getLaborWorkerInformation: (state) => { return state.laborWorkerInformation}
  ,getLaborDownloadReport: (state) => { return state.downloadReport}

}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}