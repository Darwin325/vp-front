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
    setCategories: (state, categories) => {
      state.categories = categories;
    },
    setRightPetition: (state, rightPetition) => {
      state.rightPetition = [];
      state.rightPetition = rightPetition;
    },
    setLoading: (state, loading) => {
      state.loading = loading;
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

    //Trae listado de derechos de petición
    actGetRightPetition: async ({
      commit
    }) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getRightPetition();
        commit('setLoading', false);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setRightPetition', response);
        }
        return true;
    },
    //Filtra el listado de derechos de petición
    actFilterRightPetition: async ({
      commit
    },filter) => {
        commit('setLoading', true);
        let response = {'data':[]}
        let dp = await ApiPermisos.getRightPetition();
        if(filter.id != '' && filter.state != ''){
          for (let i = 0; i < dp.data.length; i++){
            if (dp.data[i].subresponsible != null && dp.data[i].status === filter.state){ 
              response.data.push(dp.data[i])
            }
          }
        }else if (filter.id === '' && filter.state != ''){
          
          response.data = dp.data.filter( dps => dps.status === filter.state) 
          console.log(response.data)
        }else if (filter.id != '' && filter.state === ''){
            for (let i = 0; i < dp.data.length; i++){
              if (dp.data[i].subresponsible != null){ 
              response.data.push(dp.data[i])
              }
            }  
        }else {
          response.data = dp.data
        }
        commit('setLoading', false);
        if (response.error) {
            return response.error;
        }
        else{
          console.log(response)
          commit('setRightPetition', response);
        }
        return true;
        
    },
  },
}