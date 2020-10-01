import ApiPermisos from './../../services/apiPermisos'


export default {
  namespaced: true,
  // state,
  // actions,
  // mutations,
  // getters
  state: {
    request: [], //businessPartner
    errorMsj: '',
  },
  getters: {},
  mutations: {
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

  },
}