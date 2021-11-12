import ApiPermisos from '../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    categories: [],
    loading: false,
    propinasGeneral: [],
    listpointsales: {
      data: {}
    },
    zones: []
  },
  getters: {
    getAllPropinasGeneral: (state) =>{
      return state.propinasGeneral;
    },

    getAllListPointSales: (state) =>{
      return state.listpointsales;
    },

    getAllZones: (state) =>{
      return state.zones;
    },
    
  },
  mutations: {
    setPropinasGeneral: (state, propinas) => {
      state.propinasGeneral = [];
      state.propinasGeneral = propinas;
    },
    setLoading: (state, loading) => {
      state.loading = loading;
    },
    setListPointSales: (state, propinas) => {
      state.listpointsales = [];
      state.listpointsales = propinas;
    },

    setListZones: (state, zones) => {
      state.zones = [];
      let zones_ = []
      zones_ = zones.map(function(element) {
        let elemento = {};
        elemento.value = element.id;
        elemento.text = element.name;
        return elemento;
      });

      state.zones = zones_;
    },
    
  },
  actions: {    
     //Trae listado de las personas
    actGetPropinasGeneral: async ({
      commit
    },data) => {
        commit('setLoading', true);
        let response = {};
        switch (data.func) {
          case 'getTipsGeneral':
            response = await ApiPermisos.getTipsGeneral();
            break;
          case 'getTipsLineDeal':
            response = await ApiPermisos.getTipsLineDeal(data.data);
            break;
          case 'getTipsDaily':
            response = await ApiPermisos.getTipsDaily(data.data);
            break;
        }
        
        if (response.error) {
            return response.error;
        }
        else{
          commit('setLoading', false);
          commit('setPropinasGeneral', response);
        }
        return response;
    },

     //Trae los puntos de ventas
     actGetPuntosVenta: async ({
      commit
    },data) => {
        commit('setLoading', true);
        let response = {};
        response = await ApiPermisos.getlistPointSales(data.data, data.pro_point_sale_id);        
        if (response.error) {
            return response.error;
        }else{
          commit('setLoading', false);
          commit('setListPointSales', response);
        }
        return response;
    },

    // Obtener las zonas de las bodegas
    actGetZonas: async ({
      commit
    },data) => {
        commit('setLoading', true);
        let response = {};
        response = await ApiPermisos.getlistZones(data);        
        if (response.error) {
            return response.error;
        }else{
          commit('setLoading', false);
          commit('setListZones', response.data);
        }
        return response;
    },

    
    
  },
}