import Axios from 'axios';

import config from './config'

//CALLBACKS
const callback = {
    success: (response) => {
        return response.data;
    },
    /*errorConn: (error) => {
        return false;
    }*/
}

Axios.interceptors.response.use(
    (resp) => {
      let v = resp.headers['vers'] || 'default'
      if(v !== localStorage.getItem('vers') && resp.config.method == 'get'){
        localStorage.setItem('vers', v)
        window.location.reload() // For new version, simply reload on any get
       }
    return Promise.resolve(resp)
  })

//all services of Permisos , data
export default {
    get: (uri, token/*, data*/) => {
        const request = Axios.get(config.permisosApi + uri, config.axiosConf(token));
        return request
            .then(callback.success)
            .catch(callback.errorConn);
    },    
    post: (uri, token, data) => { 
        const request = Axios.post(config.permisosApi + uri, data, config.axiosConf(token));
        return request
            .then(callback.success)
            .catch(callback.errorConn);
    },
    put: (uri, token, data) => {
        const request = Axios.put(config.permisosApi + uri, data, config.axiosConf(token));
        return request
            .then(callback.success)
            .catch(callback.errorConn);
    },
    patch: (uri, token, data) => {
        const request = Axios.patch(config.permisosApi + uri, data, config.axiosConf(token));
        return request
            .then(callback.success)
            .catch(callback.errorConn);
    },
    delete: (uri, token, data) => {
        const request = Axios.delete(config.permisosApi + uri, data, config.axiosConf(token));
        return request
            .then(callback.success)
            .catch(callback.errorConn);
    },
}