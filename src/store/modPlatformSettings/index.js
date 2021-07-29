import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    loading: false,
    lineDeals: []
  },
  getters: {},
  mutations: {
    setLoading: (state, loading) => {
      state.loading = loading;
    },
    setLineDeal:(state, lineDeals) => {
      state.lineDeals = lineDeals  
    }
  },
  actions: {    
    //Trae la lista lineas de Negocio
    actLineDeal: async ({
      commit
    }) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getLineDeal();
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setLineDeal', response);
        }
        return true;
    },

    // Guarda una linea de negocio

     actSaveLineDeal: async ({
       commit
     }, data) => {
       commit('setLoading', true);
       let response = await ApiPermisos.saveLineDeal(data);
       commit('setLoading', false);
       if (response.error) {
         return response.error;
       }
       else{
         return response;
       }
     },

     // Actualiza una linea de negocio

     actUpdateLineDeal: async ({
         commit
     }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.uptLineDeal(data);
        commit('setLoading', false);
        if (response.error) {
          return response.error;
        }
        else{
          return response;
        }
     },

     // Elimina una linea de negocio

     actDeleteLineDeal: async ({
        commit
    }, id) => {
       commit('setLoading', true);
       let response = await ApiPermisos.delLineDeal(id);
       commit('setLoading', false);
       if (response.error) {
         return response.error;
       }
       else{
         return response;
       }
    }
  },
}