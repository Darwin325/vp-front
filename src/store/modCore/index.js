import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {    
    //user: null,
    user: JSON.parse(localStorage.getItem('user') || "{}"),    
    onboarding: '',
    loadingOn: '',        
  },
  getters: {
    getUser: state => {
      return state.user
    },
    getUsersCustomHome: state => {
      if(typeof(state.user.custom_home_object) !== 'undefined') {
        return JSON.parse(state.user.custom_home_object);
      } else {
        return null;
      }
    },
  },
  mutations: {
    setUser: (state, user) => {
      state.user = user;
      localStorage.setItem('user', JSON.stringify(state.user));
    },
    setOnboarding: (state, onboarding) => {
      state.onboarding = onboarding;      
    },
    setLoadingOn: (state, loadingOn) => {
      state.loadingOn = loadingOn;
    },
  },
  actions: {
    /*actUser: async ({
      commit,
      state
    }) => {
      let response = await ApiPermisos.core_employee(state.user);
      console.log("response actUser: "+JSON.stringify(response))
      if (response.error) {
        commit('setUser', state.userDefault);
      }
      commit('setUser', response.data);
      return response.data;
    },*/
    
    actAuthLogin: async ({
      commit
    }, data) => {
      let response = await ApiPermisos.identification_access(data);
      if (response.error) {
        return response.error;
      }
      commit('setUser', response.data.user);
      commit('setUser', response.data.user);
      localStorage.setItem('token', response.data.api_token);
      return true;
    },
    
    //Trae la informacion del onboarding por rol
    actGetOnboarding: async ({
      commit
    }, rol) => {
        //console.log(data);
        commit('setLoadingOn', true); // Start loading
        let response = await ApiPermisos.getOnboarding(rol);
        commit('setLoadingOn', false); // End loading
        if (response.error) {
            return response.error;
        }
        else{
          commit('setOnboarding', response);
        }
        return true;
    },
  },
}