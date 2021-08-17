import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    selected:null,      
    loading: false,
    lineDeals: [],
    lineDeal: {},
    supportBags:[],
    scenarios:[],
    groupOfCharges:[],
    charges:[],
    pointsSales:[],
    pointsSale:{},
    services:{},
    banks:[],
    bank:{},
    zones:[],
    zone:{},
    error:{},
    message:{},
    typeOfList:{
      banks:1
    }
  },
  getters: {},
  mutations: {
    setSelect:(state, selected) => {
      state.selected = selected
    },
    setLoading: (state, loading) => {
      state.loading = loading;
    },
    setLineDeals:(state, lineDeals) => {
      state.lineDeals = lineDeals  
    },
    setLineDeal:(state, lineDeal) => {
      state.lineDeal = lineDeal.data  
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
    setPointSales:(state, pointsSale) => {
      state.pointsSale = pointsSale.data
    },
    setGroupOfCharges:(state, groupOfCharges) => {
      state.groupOfCharges = groupOfCharges
    },
    setBanks:(state, banks) => {
      state.banks = banks
    },
    setBank:(state, bank) => {
      state.bank = bank.data
    },
    setZones:(state, zones) => {
      state.zones = zones
    },
    setZone:(state, zone) => {
      state.zone = zone.data
    },
  },
  actions: {    
    // Guarda la selección

    actSelected({commit},selection) {
      commit('setSelect',selection)
    },

    // Guarda error

    actSetError({commit},error) {
      commit('setError',error)
    },

    // Guarda mensaje de exito

    actSetMessage({commit},message) {
      commit('setMessage',message)
    },

    //Trae la lista lineas de Negocio
    actLineDeals: async ({
      commit
    },data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getLineDeals(data);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setLineDeals', response);
        }
        return true;
    },

    //Trae la linea de Negocio
    actLineDeal: async ({
      commit
    }, id) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getLineDeal(id);
        if (response.error) {
            return response.error;
        }
        else{
          console.log(response)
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
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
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
          commit('setError', response.error);
          return response.error;
        }
        else{
          commit('setMessage', response);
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
        commit('setError', response.error);
         return response.error;
       }
       else{
        commit('setMessage', response);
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

      // Trae los Punto de venta por ID

    actPointSales: async ({
      commit
    }, id) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getPointSales(id);
        if (response.error) {
          commit('setError', response.error);
          return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setPointSales', response);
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
          commit('setError', response.error);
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

    //Trae las categorias por ID de lsa opciones de los select general
    actSelectOptions: async ({
      commit
    }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getSelectById(data);
        commit('setLoading', false);
        if (response.error) {
           commit('setError', response.error);
            return response.error;
        }else{
          if(data.type_list_id == 1)
          commit('setBanks', response);
        }
        return true;
    },
    // Guarda un banco

    actSaveBank: async ({
      commit
    }, data) => {
      commit('setLoading', true);
      let response = await ApiPermisos.saveBank(data);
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

    //Trae los datos del Banco a editar
    actGetBank: async ({
      commit
    }, id) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getBank(id);
        if (response.error) {
          commit('setError', response.error);
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setBank', response);
        }
        return true;
    },
    //Actualiza un banco

    actActBank: async ({
      commit
    }, data) => {
      commit('setLoading', true);
      let response = await ApiPermisos.uptBank(data);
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

     // Elimina un banco

     actDelBank: async ({
      commit
      }, id) => {
        commit('setLoading', true);
        let response = await ApiPermisos.delBank(id);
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

    //Trae las Zonas getZoneByLB

    actGetZones: async ({
      commit
    },page) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getZones(page);
        if (response.error) {
          commit('setError', response.error);
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setZones', response);
        }
        return true;
    },

    //Trae las Zonas por lineas de Negocio

    actGetZonesByLB: async ({
      commit
    },page) => {
        let response = await ApiPermisos.getZoneByLB(page);
        if (response.error) {
          commit('setError', response.error);
            return response.error;
        }
        else{
          commit('setZones', response);
        }
        return true;
    },

    // Guarda una Zona

    actSaveZone: async ({
      commit
    }, data) => {
      commit('setLoading', true);
      let response = await ApiPermisos.saveZone(data);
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

    //Trae los datos de la zona a editar
    actGetZone: async ({
      commit
    }, id) => {
        commit('setLoading', true);
        console.log('working')
        let response = await ApiPermisos.getZone(id);
        if (response.error) {
          commit('setError', response.error);
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setZone', response);
        }
        return true;
    },
    //Actualiza una Zona

    actActZone: async ({
      commit
    }, data) => {
      commit('setLoading', true);
      let response = await ApiPermisos.uptZone(data);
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

     // Elimina una Zona

     actDelZone: async ({
      commit
      }, id) => {
        commit('setLoading', true);
        let response = await ApiPermisos.delZone(id);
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