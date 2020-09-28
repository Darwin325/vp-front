import ApiPermisos from './../../services/apiPermisos'


export default {
  namespaced: true,
  // state,
  // actions,
  // mutations,
  // getters
  state: {
    bps: [], //businessPartner
    errorMsj: '',
  },
  getters: {},
  mutations: {
    setBPs: (state, BPs) => {
      state.bps = BPs;
    },
  },
  actions: {
    /*
     *
     * REQUEST 
     * 
     */
  //Trae todos los Business Partner
  actGetBP: async ({
    commit
    }, data) => {
        console.log(data);
        let response = await ApiPermisos.GetBP();
        if (response.error) {
            return response.error;
        }
        commit('setBPs', response);
        return true;
    },

    //Guarda la solicitud de permiso Sindical
    actSaveRequest: async ({
      commit
    }, data) => {
      let response = await ApiPermisos.saveRequest(data);
      commit('errorMsj', response);
      if (response.error) {
        return response.error;        
      }
      else{
        return response;
      }
      
    },

  },
}