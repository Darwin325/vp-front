import ApiPermisos from './../../services/apiPermisos'


export default {
  namespaced: true,
  // state,
  // actions,
  // mutations,
  // getters
  state: {    
    demands: [],
    errorMsj: '',
  },
  getters: {},
  mutations: {
    setDemands: (state, demands) => {
      state.demands = demands;
    },
  },
  actions: {
    /*
     *
     * ALL DEMANDS
     * 
     */
    actGetLicenses: async ({
      commit
      }, data) => {
        console.log(data);
        let response = await ApiPermisos.GetLicenses();
        console.log("response "+response);
        if (response.error) {
            return response.error;
        }
        commit('setDemands', response);
        return true;
    },
  },
}