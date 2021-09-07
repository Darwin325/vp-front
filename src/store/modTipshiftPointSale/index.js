import ApiPermisos from '../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    categories: [],
    loadingH: false,
    turnos: [],
    colaboradores: [],
    novedades: [],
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

    //Guardar escenarios con los PDV
    actSavePdvEscenarios: async ({
      commit
    }, data) => {
        //commit('setLoadingModal', true);
        let response = await ApiPermisos.saveReportPdvEscenarios(data);
        if (response.error) {
            return response.error;
        }
        else{
          //commit('setLoadingModal', false);
          commit('setColaboradores', response.data.colaboradores);
          commit('setNovedades', response.data.novedades);
        }
        return response;
    },
    
  },
}