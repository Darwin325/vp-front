//import ApiPermisos from "./../../../services/apiPermisos";

export default {
  namespaced: true,
  state: {
    scenarios: [],
    scenarioselected: {},
    loading: false,
    lineDeals: [],
    error: {},
    message: {},
    history: {},
  },
  getters: {},
  mutations: {
    setLoading: (state, loading) => {
      state.loading = loading;
    },
    setScenarios: (state, scenarios) => {
      state.scenarios = scenarios;
    },
  },
  actions: {
    //Trae la lista lineas de Negocio
    actScenarios: async ({ commit }) => {
      try {
        commit("setLoading", true);
        commit("setLoading", false);
        commit("setLineDeals", [{ name: "scenario 1" }]);
      } catch (error) {
        return error;
      }
    },
  },
};
