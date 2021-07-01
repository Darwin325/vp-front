
import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    categories: [],
    rightPetition: [],
    loading: false,
  },
  getters: {},
  mutations: {
    setRightPetition: (state, rightPetition) => {
      state.rightPetition = [];
      state.rightPetition = rightPetition;
    },
    setLoading: (state, loading) => {
      state.loading = loading;
    },
  },
  actions: {    
    // Guarda los reportes de turnos
    actSaveTipshift: async ({
      commit
    }, data) => {
      commit('setLoading', true);
      let response = await ApiPermisos.saveRightPetition(data);
      commit('setLoading', false);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },  

    //Trae listado de las personas
    actGetTipshift: async ({
      commit
    }, data) => {
        commit('setLoading', true);
        console.log('actGetTipshift');
        let response = await ApiPermisos.getTipshift(data);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setRightPetition', response);
        }
        return true;
    },
  },
}