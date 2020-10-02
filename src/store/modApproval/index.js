import ApiPermisos from './../../services/apiPermisos'


export default {
  namespaced: true,
  // state,
  // actions,
  // mutations,
  // getters
  state: {    
    errorMsj: '',
  },
  getters: {},
  mutations: {    
  },
  actions: {
    /*
     *
     * APPROVALS
     * 
     */
    //Guarda la aprobacion del tiquete
    actSaveTktApproval: async ({
      commit
    }, data) => {

      let id = data[0];
      let estado = data[1];

      let response = await ApiPermisos.saveTktApproval(id,estado);
      commit('errorMsj', response);
      if (response.error) {
        return response.error;
      }
      else{
        return response;
      }
    },

    //Guarda el archivo del tiquete
    actSaveTktFile: async ({
      commit
    }, data) => {

      let id = data[0];
      let file = data[1];

      let response = await ApiPermisos.saveTktFile(id,file);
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