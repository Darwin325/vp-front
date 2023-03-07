import {
  getLaborUnions,
  getLaborUnionsEmployee,
  getLaborUnionGraphicData,
  getUnionWorkerInformation
} from '@/services/modules/permisos-sindicales/v2/statistics/service'

const state = () => ({
  laborUnions:[],
  employees: [],
  laborGraphicsData: [],
  laborWorkerInformation: [],

  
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
    console.log(dataGraphic)
    const { result } = await getLaborUnionGraphicData(dataGraphic)
    commit('SET_LABOR_GRAPHICS_DATA', result)
  },
  async getWorkerInformation({commit},dataWorker) {
    const { result } = await getUnionWorkerInformation(dataWorker)
    commit('SET_LABOR_WORKER_INFORMATION', result)
  }  
  
}

const getters = {
  getLaborUnions: (state) => { return state.laborUnions },
  getEmployees: (state) => { return state.employees },
  getGraphicDataUnion: (state) => { return state.laborGraphicsData },
  getLaborWorkerInformation: (state) => { return state.laborWorkerInformation},
  
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}