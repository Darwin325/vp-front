// import actions from './actions';
// import getters from './getters';
// import mutations from './mutations.js';
// import state from './state';

import ApiPermisos from './../../services/apiPermisos'


export default {
  namespaced: true,
  // state,
  // actions,
  // mutations,
  // getters
  state: {
    legalDocs: [],
    user: null,
    userDefault: {
      id: 0,
      prof_profile_id: 0,
    },
    favorites: {
      pokerBox: true,
      meUnoBox: true,
      zalvaBox: true,
      entrepreneurBox: true,
      aguilaBox: true,
      pairingBox: true,
      permisosBox: true,
      permisosCheerBox: true,
      fepBox: true,
    },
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
      localStorage.setItem('user', JSON.stringify(user));
    },
    setLegalDocs: (state, legalDocs) => {
      state.legalDocs = legalDocs;
    },
    setFavorites: (state, favorites) => {
      state.user.custom_home_object = JSON.stringify(favorites);
    }
  },
  actions: {
    /*
     *
     * DATA USER 
     * 
     */
    actUser: async ({
      commit,
      state
    }) => {
      let response = await ApiPermisos.core_employee(state.user);
      if (response.error) {
        commit('setUser', state.userDefault);
      }
      commit('setUser', response.data);
      return response.data;
    },
    /*
     *
     *   AUTHENTICATION
     * 
     */
    actAuthAcount: async ({
      commit
    }, data) => {
      let response = await ApiPermisos.identification_account(data);
      if (response.error) {
        return response.error;
      }
      commit('setUser', response.data.user);
      localStorage.setItem('token', response.data.api_token);
      return true;
    },
    actAuthLogin: async ({
      commit
    }, data) => {
      let response = await ApiPermisos.identification_access(data);
      if (response.error) {
        return response.error;
      }
      commit('setUser', response.data.user);
      localStorage.setItem('token', response.data.api_token);
      return true;
    },
    actAuthActivate: async ({
      commit,
      state
    }, data) => {
      data.id = state.user.id;
      data.cc = state.user.cc;
      let response = await ApiPermisos.identification_activate(data);
      if (response.error) {
        return response.error;
      }
      return true;
    },
    actContentDocuments: ({
      commit
    }) => {
      ApiPermisos.content_documents().then((response) => {
        commit('setLegalDocs', response.data);
      })
    },    
  },
}