import ApiPermisos from '../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    loadingNovelties: false,
    novelties:{
      data: {}
    },
    detailnovelties:{
      data: {}
    },
  },
  getters: {
    getAllNovelties: (state) =>{
      return state.novelties;
    },

    getAllDetailNovelties: (state) =>{
      return state.detailnovelties;
    },
    
  },
  mutations: {

    setLoading:(state, loading) => {
      state.loadingNovelties = [];
      state.loadingNovelties = loading;
    },
    setNovelties: (state, novelties) => {
      state.novelties = [];
      state.novelties = novelties;
    },

    setDetailNovelties: (state, detailnovelties) => {
      state.detailnovelties = [];
      state.detailnovelties = detailnovelties;
    },    
    
  },
  actions: { 

     // Listar datatable de las novedades
     actGetNovelties: async ({
      commit
    },data) => {
        commit('setLoading', true);
        let response = {};
        response = await ApiPermisos.getlistNovelties(data);        
        if (response.error) {
            return response.error;
        }else{
          commit('setLoading', false);
          commit('setNovelties', response);
        }
        return response;
    },

    
    
  },
}