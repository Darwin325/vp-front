import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    infoRP: [],
    responsibles: [],
  },
  getters: {},
  mutations: {
    setInfoRP: (state, infoRP) => {
      state.infoRP = infoRP;
    },
    setResponsibles: (state, responsibles) => {
      state.responsibles = responsibles;
    },
  },
  actions: {    
    //Trae la informacion del derecho de peticion
    actGetInfoRP: async ({
      commit
    }, id) => {
        let response = await ApiPermisos.getInfoRP(id);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setInfoRP', response);
        }
        return true;
    },

    //Trae la informacion de los responsables de los derechos de peticion
    actGetResponsibles: async ({
      commit
    }, id) => {
        let response = await ApiPermisos.getResponsibles(id);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setResponsibles', response);
        }
        return true;
    },

    // Guarda info asociada a un derecho de petición
    actSaveInfoRP: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.saveInfoRP(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },  

    //Trae la informacion de las categorias del derecho de petición
    /*actGetRightPetition: async ({
      commit
    }) => {
        let response = await ApiPermisos.getRightPetition();
        if (response.error) {
            return response.error;
        }
        else{
          commit('setRightPetition', response);
        }
        return true;
    },*/
  },
}