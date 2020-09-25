import AxiosPermisos from './axiosPermisos'

/* all URI to API */
const uri = {
  identification_accessUri: '/identification/access',
  changeLetterUri: '/licTemplate',  
}

//all services of Permisos
export default {
  /* 
   *
   * CORE 
   *
   */
  /*core_employee: async (data) => {
    //validate if the user exists
    return await AxiosPermisos.get(uri.core_employee + '/' + data.id, true, {});
  },*/
  /* 
   *
   * CORE AUTENTHICATION 
   *
   */
  identification_access: async (data) => {
    //validate if the user exists
    return await AxiosPermisos.post(uri.identification_accessUri, false, data);
  },
  /* 
   *
   * EDIT LETTER 
   *
   */
  changeLetter: async (data) => {
    return await AxiosPermisos.post(uri.changeLetterUri, true, data);
  },

  /* 
   *
   * REQUEST
   *
   */
  saveRequest: async (data) => {
    return await AxiosPermisos.post(uri.changeLetterUri, true, data);
  },
}