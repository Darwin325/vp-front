import ApiPermisos from '../../services/apiPermisos'

export default {
    namespaced: true,
    state: {
        loading: false,
        loading2: false,
        loading3: false,
        error:{},
        message:{},
        newSVE:{},
        tableSVE:{}
    },
    getters: {},
    mutations: {
        setLoading: (state, loading) => {
            state.loading = loading;
        },
        setLoading2: (state, loading2) => {
          state.loading2 = loading2;
        },
        setLoading3: (state, loading3) => {
          state.loading3 = loading3;
        },
        setError:(state, error) => {
            state.error.message = error  
        },
        setMessage:(state, message) => {
            state.error = {}
            state.message = message  
        },
        setNewSVE:(state, newSVE) => {
            state.newSVE = newSVE.message
        },
        setSVEsTable:(state,tableSVE) => {
          state.tableSVE = tableSVE.data
        }
        
    },
    actions: {   

        //Trae las listas desplegables del formulario de Creación de ausentismos

    actGetListsAbsenteeism: async ({
      commit
    }) => {
      try {
        commit('setLoading2', true);
        let response = await ApiPermisos.getListsAbsenteeism();
        commit('setLoading2', false);
        if (response.error) {
            commit('setError', response.error.trace.message[0]);
            return response.error;
        }
        else{
          commit('setListsAbsenteeism', response);
        }
      } catch (error) {
        let error2 = error.response
        commit('setError', error2.data.message);
      }
    },

       //Guarda un SVE

       actSaveSVE: async ({
        commit
      }, data) => {
        try {
          commit('setLoading3', true);
          let response = await ApiPermisos.saveSVE(data);
          commit('setLoading3', false);
          if (response.error) {
              commit('setError', response.error.trace.message[0]);
              return response.error;
          }
          else{
            commit('setNewSVE', response);
          }
        } catch (error) {
          let error2 = error.response
          commit('setError', error2.data.message);
        }
      },

        //Trae los SVE paginados

        actGetSVETable: async ({
          commit
        }, data) => {
          try {
            commit('setLoading3', true);
            let response = await ApiPermisos.getSVETable(data);
            commit('setLoading3', false);
            if (response.error) {
                commit('setError', response.error.trace.message[0]);
                return response.error;
            }
            else{
              commit('setSVEsTable', response);
            }
          } catch (error) {
            let error2 = error.response
            commit('setError', error2.data.message);
          }
        },
    },
  }
  