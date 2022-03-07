import ApiPermisos from '../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    categories: [],
    loadingH: false,
    loadingSave: false,
    pointSaleIndex: [],
    historial: [],
  },
  getters: {
    getAllTurnos: (state) =>{
      return state.turnos;
    }
  },
  mutations: {
    setTurnos: (state, turnos) => {
      state.tipshift = [];
      state.tipshift = turnos;
    },
    setLoading: (state, loadingH) => {
      state.loadingH = loadingH;
    },
    setLoadingSave: (state, loadingSave) => {
      state.loadingSave = loadingSave;
    },

    

    setPointSaleIndex: (state, pointSaleIndex) => {
      state.pointSaleIndex = [];
      state.pointSaleIndex = pointSaleIndex;
    },

  },
  actions: {    
     //Trae listado de las personas
    actGetDatatable: async ({
      commit
    }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getReportPdvEscenarios(data);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setTurnos', response);
        }
        return response;
    },

    // Obtener carga de la página
    actGetIndex: async ({
      commit
    }) => {
        commit('setLoading', true);
        let response = await ApiPermisos.actGetIndex();
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setPointSaleIndex',response);
          
        }
        return response;
    },

    //Guardar escenarios con los PDV
    actSavePdvEscenarios: async ({
      commit
    }, data) => {
        commit('setLoadingSave', true);
        let response = await ApiPermisos.saveReportPdvEscenarios(data);
        if (response.error) {
            return response.error;
        }
        commit('setLoadingSave', false);
        return response;
    },
    
  },
}