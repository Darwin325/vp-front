import ApiPermisos from '../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    categories: [],
    loading: false,
    propinasGeneral: [],
  },
  getters: {
    getAllPropinasGeneral: (state) =>{
      return state.propinasGeneral;
    },
    
  },
  mutations: {
    setPropinasGeneral: (state, propinas) => {
      state.propinasGeneral = [];
      state.propinasGeneral = propinas;
    },
    setLoading: (state, loading) => {
      state.loading = loading;
    },
    
  },
  actions: {    
     //Trae listado de las personas
    actGetPropinasGeneral: async ({
      commit
    }) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getTipsGeneral();
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setPropinasGeneral', response);
        }
        return response;
    },

    
    
  },
}