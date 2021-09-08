import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    categories: [],
    loadingH: false,
    turnos: [],
    colaboradores: [],
    novedades: [],
    historial: []
  },
  getters: {
    getAllTurnos: (state) =>{
      return state.turnos;
    },
    getAllColaboradores: (state) =>{
      return state.colaboradores;
    },
    getAllNovedades: (state) =>{
      return state.novedades;
    }
  },
  mutations: {
    setTurnos: (state, turnos) => {
      state.tipshift = [];
      state.tipshift = turnos;
    },
    setColaboradores: (state, colaboradores) => {
      state.colaboradores = [];
      state.colaboradores = colaboradores;
    },
    setHistory: (state, historial) => {
      state.historial = [];
      state.historial = historial;
    },
    setNovedades: (state, novedades) => {
      state.novedades = [];
      state.novedades = novedades;
    },
    setLoading: (state, loadingH) => {
      state.loadingH = loadingH;
    },
    
  },
  actions: {    
     //Trae listado de las personas
    actGetTurnos: async ({
      commit
    }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getReportPropinas(data);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setTurnos', response);
        }
        return response;
    },

    //Traer los colaboradores y las novedades
    actGetColaboradoresNovedades: async ({
      commit
    }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getReportColaboradoresNovedades(data);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setColaboradores', response.data.colaboradores);
          commit('setNovedades', response.data.novedades);
        }
        return response;
    },

    actGetHistorial: async ({
      commit
    }, data) => {
        commit('setLoading', true);
        let response = await ApiPermisos.getReportHistory(data);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setHistory', response.data);
        }
        return response;
    },
    
  },
}