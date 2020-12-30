import ApiPermisos from './../../services/apiPermisos'

export default {
  namespaced: true,
  state: {
    errorMsj: '',
    infoRP: [],
    responsibles: [],
    files: [],
    infoForum: [],
    stateProcess: 0,
    linkProccess: 0,
    infoRPl: [],
    evidences: [],
    informerInfo: [],
  },
  getters: {},
  mutations: {
    setInfoRP: (state, infoRP) => {
      state.infoRP = infoRP;
    },
    setResponsibles: (state, responsibles) => {
      state.responsibles = responsibles;
    },
    setFiles: (state, files) => {
      state.files = files;
    }, 
    setInfoForum: (state, infoForum) => {
      state.infoForum = infoForum;
    },
    setStateProcess: (state, stateProcess) => {
      state.stateProcess = stateProcess;
    },
    setInfoRPl: (state, infoRPl) => {
      state.infoRPl = infoRPl;
    },
    setEvidences: (state, evidences) => {
      state.evidences = evidences;
    },
    setLinkProccess: (state, linkProccess) => {
      state.linkProccess = linkProccess;
    }, 
    setInformerInfo: (state, informerInfo) => {
      state.informerInfo = informerInfo;
    },
  },
  actions: {    
    //Trae la informacion del derecho de peticion
    actGetInfoRP: async ({
      commit
    }, id) => {
        let response = await ApiPermisos.getInfoRP(id);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setInfoRP', response);
        }
        return true;
    },

    //Trae la informacion de los responsables de los derechos de peticion
    actGetResponsibles: async ({
      commit
    }, id) => {
        let response = await ApiPermisos.getResponsibles(id);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setResponsibles', response);
        }
        return true;
    },

    // Guarda info asociada a un derecho de petición
    actSaveInfoRP: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.saveInfoRP(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },

    // Adiciona participante al foro
    actAddUserForum: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.addUserForum(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },

    //Trae archivos asociados al Derecho peticion
    actGetfiles: async ({
      commit
    }, id) => {
        let response = await ApiPermisos.getfiles(id);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setFiles', response);
        }
        return true;
    },

    // Envia respuesta del DP
    actSendResponse: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.sendResponse(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },

    //Trae informacion del Foro
    actGetInfoForum: async ({
      commit
    }, id) => {
        let response = await ApiPermisos.getInfoForum(id);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setInfoForum', response);
        }
        return true;
    },

    // Envia comentario padre al foro
    actSendComment: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.sendComment(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },

    // Envia archivo al foro
    actSendFilesForum: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.sendFilesForum(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },

    // Listar evidencias del DP
    actGetEvidencesRP: async ({
      commit
    }, id) => {
        let response = await ApiPermisos.getEvidencesRP(id);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setEvidences', response);
        }
        return true;
    },

    // Guarda evidencia
    actSaveEvidenceRP: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.saveEvidenceRP(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },

    // Guarda evidencia
    actSendRequestBP: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.sendRequestBP(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },

    // Carga toda la información del rol informador
    actGetInformerInfo: async ({
      commit
    }, email) => {
        let response = await ApiPermisos.getInformerInfo(email);
        if (response.error) {
            return response.error;
        }
        else{
          commit('setInformerInfo', response);
        }
        return true;
    },

    // Borra archivo del foro
    actDeleteFileForum: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.deleteFileForum(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },

    // Borra archivo evidencia DP
    actDeleteFileEvidence: async ({
      commit
    }, id) => {      
      let response = await ApiPermisos.deleteFileEvidence(id);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },

    // Actualiza el estado de Foro
    actPutStatusForum: async ({
      commit
    }, data) => {
      let id = data[0];
      let params = data[1];
      let response = await ApiPermisos.putStatusForum(id,params);
      if (response.error) {
        commit('errorMsj', response);
        return response.error;
      }
      else{
        return response;
      }
    },
    
  },
}