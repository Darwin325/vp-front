import {
  getLaborUnions,
  getLaborUnionsEmployee
} from '@/services/modules/permisos-sindicales/v2/statistics/service'

const state = () => ({
  laborUnions:[],
  employees: [],
})

const mutations = {
  SET_LABOR_UNIONS (state, laborUnions) {
    state.laborUnions = laborUnions
  },
  SET_LABOR_UNIONS_EMPLOYEE (state, employee = []) {
    state.employees = employee
  },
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
}

const getters = {
  getLaborUnions: (state) => { return state.laborUnions },
  getEmployees: (state) => { return state.employees },
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
