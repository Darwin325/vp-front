//import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: { 
    processes: [],   
    process: {
      id: 1, // 0 or 1
      status: 4, // 1, 2, 3, 4, 5
      summons: 0, //0 or null
      record: null,  // 0 or null
      penalty: 1,  // 1 or null
      penaltyRecord: 0,  // 0 or null
      resource: 2,  // 0 or null
      resourceResponse: 1
    },
  },
  getters: {
    
  },
  mutations: {
    
  },
  actions: {
    
  },
}