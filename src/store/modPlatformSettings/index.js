import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    loading: false,
    lineDeals: [],
    supportBags:[],
    scenarios:[],
    groupOfCharges:[],
    charges:[],
    pointsSales:[],
    services:{},
    error:{},
    message:{}
  },
  getters: {},
  mutations: {
    setLoading: (state, loading) => {
      state.loading = loading;
    },
    setLineDeal:(state, lineDeals) => {
      state.lineDeals = lineDeals  
    },
    setSupportBags:(state, supportBags) => {
        state.supportBags = supportBags  
      },
    setError:(state, error) => {
        state.error = error  
    },
    setMessage:(state, message) => {
        state.error = {}
        state.message = message  
    },
    setScenarios:(state, scenarios) => {
        state.scenarios = scenarios  
      },

    setCharges:(state, charges) => {
        state.charges = charges  
    },

    setServices:(state, services) => {
        state.services = services  
    },

    setPointsSales:(state, pointsSales) => {
        state.pointsSales = pointsSales
    },
    setGroupOfCharges:(state, groupOfCharges) => {
      state.groupOfCharges = groupOfCharges
    },
  },
  actions: {    
    // Guarda error

    actSetError({commit},error) {
      commit('setError',error)
    },

    // Guarda mensaje de exito

    actSetMessage({commit},message) {
      commit('setMessage',message)
    },

    //Trae la lista lineas de Negocio
    actLineDeal: async ({
      commit
    }) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getLineDeal();
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setLineDeal', response);
        }
        return true;
    },


    // Guarda una linea de negocio

     actSaveLineDeal: async ({
       commit
     }, data) => {
       commit('setLoading', true);
       let response = await ApiPermisos.saveLineDeal(data);
       commit('setLoading', false);
       if (response.error) {
         return response.error;
       }
       else{
         return response;
       }
     },

     // Actualiza una linea de negocio

     actUpdateLineDeal: async ({
         commit
     }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.uptLineDeal(data);
        commit('setLoading', false);
        if (response.error) {
          return response.error;
        }
        else{
          return response;
        }
     },

     // Elimina una linea de negocio

     actDeleteLineDeal: async ({
        commit
    }, id) => {
       commit('setLoading', true);
       let response = await ApiPermisos.delLineDeal(id);
       commit('setLoading', false);
       if (response.error) {
         return response.error;
       }
       else{
         return response;
       }
    },

    // Trae las bolsas de Apoyo

    actSupportBags: async ({
        commit
      }, page) => {
          commit('setLoading', true);
          let response = await ApiPermisos.getSupportBags(page);
          if (response.error) {
            commit('setError', response.error);
            return response.error;
          }
          else{
            commit('setLoading', false);
            commit('setSupportBags', response);
          }
          return true;
      },
    
      // Guarda una bolsas de Apoyo

      actSaveSupportBag: async ({
        commit
      }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.saveSupportBag(data);
        commit('setLoading', false);
        if (response.error) {
            commit('setError', response.error);
            return response.error;
        }
        else{
            commit('setMessage', response);
          return response;
        }
      },

      // Actualiza una bolsa de Apoyo

     actUpdateSupportBag: async ({
        commit
    }, data) => {
       commit('setLoading', true);
       let response = await ApiPermisos.uptSupportBag(data);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
    },
     // Elimina una bolsa de apoyo

     actDeleteSupportBag: async ({
        commit
    }, id) => {
       commit('setLoading', true);
       let response = await ApiPermisos.delSupportBag(id);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
    },

    // Trae los Escenarios

    actScenarios: async ({
        commit
      }, page) => {
          commit('setLoading', true);
          let response = await ApiPermisos.getScenario(page);
          if (response.error) {
            commit('setError', response.error);
            return response.error;
          }
          else{
            commit('setLoading', false);
            commit('setScenarios', response);
          }
          return true;
      },
    
      // Guarda un escenario

      actSaveScenario: async ({
        commit
      }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.saveScenario(data);
        commit('setLoading', false);
        if (response.error) {
            commit('setError', response.error);
            return response.error;
        }
        else{
            commit('setMessage', response);
          return response;
        }
      },

      // Actualiza un escenario

     actUpdateScenario: async ({
        commit
    }, data) => {
       commit('setLoading', true);
       let response = await ApiPermisos.uptScenario(data);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
    },
     // Elimina un escenario

     actDeleteScenario: async ({
        commit
    }, id) => {
       commit('setLoading', true);
       let response = await ApiPermisos.delScenario(id);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
    },

    // Trae los Cargos

    actCharges: async ({
        commit
      }, page) => {
          commit('setLoading', true);
          let response = await ApiPermisos.getCharges(page);
          if (response.error) {
            commit('setError', response.error);
            return response.error;
          }
          else{
            commit('setLoading', false);
            commit('setCharges', response);
          }
          return true;
      },

      // Trae las Categorias

    actServices: async ({
        commit
      }, page) => {
          commit('setLoading', true);
          let response = await ApiPermisos.getServices(page);
          if (response.error) {
            commit('setError', response.error);
            return response.error;
          }
          else{
            commit('setLoading', false);
            commit('setServices', response);
          }
          return true;
      },
    
      // Guarda un Cargo

      actSaveCharge: async ({
        commit
      }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.saveCharge(data);
        commit('setLoading', false);
        if (response.error) {
            commit('setError', response.error);
            return response.error;
        }
        else{
            commit('setMessage', response);
          return response;
        }
      },

      // Actualiza un Cargo

     actUpdateCharge: async ({
        commit
    }, data) => {
       commit('setLoading', true);
       let response = await ApiPermisos.uptCharge(data);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
    },
     // Elimina un Cargo

     actDeleteCharge: async ({
        commit
    }, id) => {
       commit('setLoading', true);
       let response = await ApiPermisos.delCharge(id);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
    },

    // Trae los Puntos de Venta

    actPointsSales: async ({
        commit
      }, page) => {
          commit('setLoading', true);
          let response = await ApiPermisos.getPointsSales(page);
          if (response.error) {
            commit('setError', response.error);
            return response.error;
          }
          else{
            commit('setLoading', false);
            commit('setPointsSales', response);
          }
          return true;
      },
    
      // Guarda un Punto de Venta

      actSavePointSale: async ({
        commit
      }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.savePointSale(data);
        commit('setLoading', false);
        if (response.error) {
            commit('setError', response.error);
            return response.error;
        }
        else{
            commit('setMessage', response);
          return response;
        }
      },

      // Actualiza un Punto de Venta

     actUpdatePointSale: async ({
        commit
    }, data) => {
       commit('setLoading', true);
       let response = await ApiPermisos.uptPointSale(data);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
    },
     // Elimina un Punto de Venta

     actDeletePointSale: async ({
        commit
    }, id) => {
       commit('setLoading', true);
       let response = await ApiPermisos.delPointSale(id);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
    },

    //Trae los Grupos de Cargos
    actGroupOfCharges: async ({
      commit
    }, page) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getGroupOfCharges(page);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setGroupOfCharges', response);
        }
        return true;
    },


    // Guarda un Grupos de Cargos

     actSaveGroupOfCharges: async ({
       commit
     }, data) => {
       commit('setLoading', true);
       let response = await ApiPermisos.saveGroupOfCharges(data);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
     },

     // Actualiza un Grupos de Cargos

     actUpdateGroupOfCharges: async ({
         commit
     }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.uptGroupOfCharges(data);
        commit('setLoading', false);
        if (response.error) {
          commit('setError', response.error);
          return response.error;
        }
        else{
          commit('setMessage', response);
          return response;
        }
     },

     // Elimina un Grupos de Cargos

     actDeleteGroupOfCharges: async ({
        commit
    }, id) => {
       commit('setLoading', true);
       let response = await ApiPermisos.delGroupOfCharges(id);
       commit('setLoading', false);
       if (response.error) {
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
         return response;
       }
    },
  },
}