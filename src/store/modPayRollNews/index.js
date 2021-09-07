import ApiPermisos from './../../services/apiPermisos'

export default {
    namespaced: true,
    state: {
        loading: false,
        error:{},
        message:{},
        trainingInfo:{}
    },
    getters: {},
    mutations: {
        setLoading: (state, loading) => {
            state.loading = loading;
        },
        setError:(state, error) => {
            state.error.message = error  
        },
        setMessage:(state, message) => {
            state.error = {}
            state.message = message  
        },
        setTrainigInfo:(state, trainingInfo) => {
            state.trainingInfo = trainingInfo.data
        }
    },
    actions: {    
      // Guarda la selección
  
      //Consulta los cargos asociados al escenario

    actGetTrainingInfo: async ({
        commit
      },page) => {
        try {
          commit('setLoading', true);
          let response = await ApiPermisos.getTrainingInfo(page);
          commit('setLoading', false);
          if (response.error) {
              commit('setError', response.error.trace.message[0]);
              return response.error;
          }
          else{
            commit('setTrainigInfo', response);
          }
        } catch (error) {
          commit('setLoading', false);
          let error2 = error.response
          commit('setError', error2.data.message);
        }
      },

    },

}
  