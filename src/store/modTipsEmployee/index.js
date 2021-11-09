import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    getTipsEmployee: [],
    loading: false,
   
  },
  getters: {},
  mutations: {
    SetTipsEmployee: (state, getTipsEmployee) => {
     console.log('Store',getTipsEmployee)
      state.getTipsEmployee = getTipsEmployee;
    },
    setLoading: (state, loading) => {
      state.loading = loading;
    },
  },
  actions: {    
    //Trae la informacion de las categorias del derecho de petición
    actGetTipsEmployee: async ({
      commit
    }) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getTipsEmployee();
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setTipsEmployee', response.data);
        }
        return true;
    },
    

    }
}

