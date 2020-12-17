//import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    processes: [],
    process: {
      id: 1, // 0 or 1
      status: 1, // 1, 2, 3, 4, 5
      summons: 1, //0 or null
      record: 1,  // 0 or null1
      penalty: 3,  // 1 or null
      penaltyRecord: 1,  // 0 or null
      resource: 1,  // 0 or null
      resourceResponse: 1,// 0 or null
    },
  },
  getters: {

  },
  mutations: {

  },
  actions: {

  },
}