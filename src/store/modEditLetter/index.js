import ApiPermisos from './../../services/apiPermisos'


export default {
  namespaced: true,
  // state,
  // actions,
  // mutations,
  // getters
  state: {
    template: '',
    errorMsj: '',
  },
  getters: {},
  mutations: {
    setTemplate: (state, template) => {
      state.template = template;
    },
  },
  actions: {
    /*
     *
     * EDIT LETTER 
     * 
     */
    actGetTemplate: async ({
      commit
      }, data) => {
        console.log(data);
        let response = await ApiPermisos.GetTemplate();
        console.log("response "+response);
        if (response.error) {
            return response.error;
        }
        commit('setTemplate', response);
        return true;
    },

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