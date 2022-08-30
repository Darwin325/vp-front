import ApiPermisos from "./../../../services/apiPermisos";

export default {
  namespaced: true,
  state: {
    prueba: {
      id: 1,
    },
    scenarios: {
      data: [],
    },
    scenario: { id: null },
    scenarioselected: { id: null },
    loading: false,
    lineDeals: { data: [] },
    loadingLineDeals: false,
    cargos: [],
    error: {},
    message: {},
    history: {},
  },
  getters: {
    getScenarios: (state) => {
      return state.scenarios;
    },

    getScenario: (state) => {
      return state.scenario;
    },

    getScenarioSelected: (state) => {
      return state.scenarioselected;
    },
  },
  mutations: {
    setLoading: (state, loading) => {
      state.loading = loading;
    },
    setLoadingLineDeals: (state, loadingLineDeals) => {
      state.loadingLineDeals = loadingLineDeals;
    },

    setScenario: (state, scenario) => {
      state.scenario = scenario;
    },

    setScenarioSelected: (state, scenarioSelected) => {
      state.scenarioSelected = scenarioSelected;
    },

    setScenarios: (state, scenarios) => {
      state.scenarios = scenarios;
    },
    setScenarioInfo: (state, scenarios) => {
      state.scenarios = scenarios;
    },
    setLineDeals: (state, lineDeals) => {
      state.lineDeals = lineDeals;
    },

    setMessage: (state, message) => {
      state.error = {};
      state.message = message;
    },
  },
  actions: {

    // Trae los Escenarios
    actSetScenario: async ({ commit }, scenario) => {
      commit("setScenario", scenario);
      return scenario;
    },

    // Trae los Escenarios
    actScenarios: async ({ commit }, page) => {
      commit("setLoading", true);
      let response = await ApiPermisos.getScenario(page);
      if (response.error) {
        commit("setError", response.error);
        return response.error;
      } else {
        commit("setLoading", false);
        commit("setScenarios", response);
      }
      return true;
    },

    //Trae la lista lineas de Negocio
    actLineDeals: async ({ commit }, data) => {
      try {
        commit("setLoadingLineDeals", true);
        let response = await ApiPermisos.getLineDeals(data);
        commit("setLoadingLineDeals", false);
        commit("setLineDeals", response);
      } catch (error) {
        return error;
      }
    },

    // Guarda un escenario

    actSaveScenario: async ({ commit }, data) => {
      try {
        commit("setLoading", true);
        let response = await ApiPermisos.saveScenario(data);
        commit("setLoading", false);
        commit("setMessage", response);
      } catch (error) {
        commit("setError", error);
        return error;
      }
    },

    // Actualiza un escenario

    actUpdateScenario: async ({ commit }, data) => {
      try {
        commit("setLoading", true);
        let response = await ApiPermisos.uptScenario(data);
        commit("setLoading", false);
        if (response.error) {
          commit("setError", response.error);
        } else {
          commit("setMessage", response);
        }
      } catch (error) {
        commit("setError", error);
      }
    },
    // Elimina un escenario

    actDeleteScenario: async ({ commit }, id) => {
      commit("setLoading", true);
      let response = await ApiPermisos.delScenario(id);
      commit("setLoading", false);
      if (response.error) {
        commit("setError", response.error);
        return response.error;
      } else {
        commit("setMessage", response);
        return response;
      }
    },

    actSetError({ commit }, error) {
      commit("setError", error);
    },

    // Guarda mensaje de exito

    actSetMessage({ commit }, message) {
      commit("setMessage", message);
    },
  },
};
