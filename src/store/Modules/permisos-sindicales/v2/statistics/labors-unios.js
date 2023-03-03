import {
  getLaborUnions,
} from '@/services/modules/permisos-sindicales/v2/statistics/service'

const state = () => ({
  laborUnions:[]
})

const mutations = {
  SET_LABOR_UNIONS (state, { administrative, operative }) {
    state.ges.administrative = administrative
    state.ges.operative = operative
  },
}

const actions = {
  async getTest({commit}) {
    await getLaborUnions().then((response)=>{
      console.log(response)
    }).catch ((response)=> {
      console.log(response)
    })
  },
}

const getters = {
  getGESAdministrative: (state) => { return state.ges.administrative },
  getGESOperative: (state) => { return state.ges.operative },
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
