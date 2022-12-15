import ApiPermisos from '../../services/apiPermisos'

export default {    
    namespaced: true,
    state: {
        loading: false,
        error:{},
        message:{},
        SveDash:{},
        SveDash_id:{},
        SveDash_cl:{},
    },
getters: {},
mutations: {
    setLoading: (state, loading) => {
        state.loading = loading;
    },
    setError:(state, error) => {
        state.error.message = error  
    },
    setMessage:(state, message) => {
        state.error = {}
        state.message = message  
    },
    setSveDash: (state, sveDash) => {
        state.sveDash = sveDash  
    },
    SetSveDash_id:(state, SveDash_id) => {
        state.SveDash_id = SveDash_id  
    },
    SetSveDash_cl:(state, SveDash_cl) => {
        state.SveDash_cl = SveDash_cl   
    },

},
actions: {   

    //Trae los Sve para el Dashboard 

actGetSveDash: async ({
  commit
}) => {
  try {
    commit('setLoading', true);
    let response = await ApiPermisos.getSveDash();
    commit('setLoading', false);
    if (response.error) {
        commit('setError', response.error.trace.message[0]);
        return response.error;
    }
    else{
      commit('setSveDash', response);
    }
  } catch (error) {
    let error2 = error.response
    commit('setError', error2.data.message);
  }
  },
    },
}