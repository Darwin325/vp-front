import ApiPermisos from './../../services/apiPermisos'

export default {
    namespaced: true,
    state: {
        loading: false,
        error:{},
        message:{},
        trainingInfo:{},
        training:{}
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
        },
        setTrainigInfoById:(state, training) => {
          state.training = training
        }
    },
    actions: {    
      // Guarda la selección
  
      //Consulta los cargos asociados al escenario getTrainingInfoById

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

      //Consulta los cargos asociados al escenario 

      actGetTrainingInfoById: async ({
        commit
      },id) => {
        try {
          commit('setLoading', true);
          let response = await ApiPermisos.getTrainingInfoById(id);
          commit('setLoading', false);
          if (response.error) {
              commit('setError', response.error.trace.message[0]);
              return response.error;
          }
          else{
            commit('setTrainigInfoById', response);
          }
        } catch (error) {
          commit('setLoading', false);
          let error2 = error.response
          commit('setError', error2.data.message);
        }
      },
    },
  }
  