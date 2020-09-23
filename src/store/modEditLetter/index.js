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
  mutations: {},
  actions: {
    /*
     *
     * EDIT LETTER 
     * 
     */
    actChangeLetter: async ({
      commit
    }, data) => {
      let response = await ApiPermisos.changeLetter(data);
      if (response.error) {
        return response.error;
      }
      commit('errorMsj', response);
    },
  },
}