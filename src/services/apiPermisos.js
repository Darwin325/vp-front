import AxiosPermisos from './axiosPermisos'

/* all URI to API */
const uri = {
  //core 
  //core_employee: '/coreEmployees',
  //core authentication
  //identification_accountUri: '/identification/account',
  //identification_activateUri: '/identification/activate',
  identification_accessUri: '/identification/access',
  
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
  /*identification_account: async (data) => {
    //validate if the user exists
    return await AxiosPermisos.patch(uri.identification_accountUri, false, data);
  },*/
  identification_access: async (data) => {
    //validate if the user exists
    return await AxiosPermisos.post(uri.identification_accessUri, false, data);
  },
  /*identification_activate: async (data) => {
    return await AxiosPermisos.patch(uri.identification_activateUri, true, data);
  },
  content_documents: async () => {
    return await AxiosPermisos.get(uri.content_documentsUri, false, {});
  },*/  

}