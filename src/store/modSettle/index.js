import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    categories: [],
  },
  getters: {},
  mutations: {
    setCategories: (state, categories) => {
      state.categories = categories;
    },
  },
  actions: {    
    //Trae la informacion de las categorias del derecho de petición
    actGetCategories: async ({
      commit
    }) => {
        let response = await ApiPermisos.getCategories();
        if (response.error) {
            return response.error;
        }
        else{
          commit('setCategories', response);
        }
        return true;
    },

    // Guarda un derecho de petición
    actSaveRightPetition: async ({
      commit
    }, data) => {      
      let response = await ApiPermisos.saveRightPetition(data);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },
  },
}