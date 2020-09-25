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
    actSaveRequest: async ({
      commit
    }, data) => {
      let response = await ApiPermisos.saveRequest(data);
      if (response.error) {
        return response.error;
      }
      commit('errorMsj', response);
    },
  },
}