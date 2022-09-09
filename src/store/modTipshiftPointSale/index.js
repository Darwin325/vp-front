import ApiPermisos from "../../services/apiPermisos";

export default {
  namespaced: true,
  state: {
    errorMsj: "",
    categories: [],
    pointSales: null,
    pointsale: { id: null },
    loading: false,
    loadingSave: false,
    pointSaleIndex: [],
    historial: [],
    error: null,
    message: null,
  },
  getters: {
    getAllTurnos: (state) => {
      return state.turnos;
    },
  },
  mutations: {
    setpointSales: (state, pointSales) => {
      state.pointSales = pointSales;
    },

    setPointSale: (state, pointsale) => {
      state.pointsale = [];
      state.pointsale = pointsale;
    },
    setLoading: (state, loading) => {
      state.loading = loading;
    },
    setLoadingSave: (state, loadingSave) => {
      state.loadingSave = loadingSave;
    },

    setPointSaleIndex: (state, pointSaleIndex) => {
      state.pointSaleIndex = [];
      state.pointSaleIndex = pointSaleIndex;
    },

    setMessage: (state, message) => {
      state.error = null;
      state.message = message;
    },

    setError: (state, error) => {
      state.message = null;
      state.error = error;
    },
  },
  actions: {
    //Trae listado de las personas
    actGetDatatable: async ({ commit }, data) => {
      commit("setLoading", true);
      await ApiPermisos.getReportPdvEscenarios(data)
        .then((response) => {
          commit("setLoading", false);
          commit("setpointSales", response);
          return response;
        })
        .catch((response) => {
          commit("setLoading", false);
          commit("setMessage", "Ocurrió un error eliminado el scenario");
          return response;
        });
    },

    // Obtener carga de la página
    actGetIndex: async ({ commit }) => {
      commit("setLoading", true);
      let response = await ApiPermisos.actGetIndex();
      if (response.error) {
        return response.error;
      } else {
        commit("setLoading", false);
        commit("setPointSaleIndex", response);
      }
      return response;
    },

    //Guardar escenarios con los PDV
    actSavePdvEscenarios: async ({ commit }, data) => {
      commit("setLoadingSave", true);
      let response = await ApiPermisos.saveReportPdvEscenarios(data);
      if (response.error) {
        return response.error;
      }
      commit("setLoadingSave", false);
      return response;
    },

    actSetPointSale: async ({ commit }, data) => {
      commit("setPointSale", data);
    },
  },
};
