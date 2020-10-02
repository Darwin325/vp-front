import ApiPermisos from './../../services/apiPermisos'


export default {
  namespaced: true,
  // state,
  // actions,
  // mutations,
  // getters
  state: {
    bps: [], //businessPartner
    request: [], //Solicitudes
    errorMsj: '',
  },
  getters: {    
  },
  mutations: {
    setBPs: (state, BPs) => {
      state.bps = BPs;
    },
    setRequest: (state, request) => {
      state.request = request;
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

    //Trae la informacion de la solicitud
    actGetRequest: async ({
      commit
    }, data) => {
        //console.log(data);
        let response = await ApiPermisos.GetRequest(data);
        if (response.error) {
            return response.error;
        }
        commit('setRequest', response);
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

    //Guarda comentarios de solicitud de permiso Sindical
    actSaveComments: async ({
      commit
    }, data) => {
      let response = await ApiPermisos.saveComments(data);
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