import Axios from "axios";

import config from "./config";

//CALLBACKS
const callback = {
  success: response => {
    return response.data;
  }
  /*errorConn: (error) => {
        return false;
    }*/
};

Axios.interceptors.response.use(resp => {
  let v = resp.headers["vers"] || "default";
  if (v !== localStorage.getItem("vers") && resp.config.method == "get") {
    localStorage.setItem("vers", v);
    window.location.reload(); // For new version, simply reload on any get
  }
  /*
   only version 1 | errors
   */
  const { data: { error } } = resp

  if(
      error
  ) {
    const { trace: { message } } = error

    if(
        message[0] === 'Unauthenticated.'
    ) {
      return redirectIsUnauthenticated()
    }

    if(
        message[0].includes('file_put_contents')
    ) {
      alert('Lo sentimos tu sesión finalizo, por problemas de cache, comunicar al equipo de desarollo para dar pronta solución')
      return redirectIsUnauthenticated()
    }

  }
  return Promise.resolve(resp);
}, error => {
  /*
   only version 2
   */
  const  { response: { status} } = error

  const list = {
    403: 'Lo sentimos no puedes realizar esta acción'
    ,401: 'Lo sentimos tu sesión finalizo'
  }

  if (
      list[status]
  ) {
    alert(list[status])
    if (
        status === 401
    ) {
      return redirectIsUnauthenticated()
    }
  }
  return Promise.reject(error)
});

/*end session */
function redirectIsUnauthenticated()
{
  localStorage.clear()
  return window.location.replace('/')
}

//all services of Permisos , data
export default {
  get: (uri, token, version = "v1", data = null) => {
    version = typeof version === "object" ? "v1" : version;
    const request = Axios.get(
      config.permisosApi + version + uri,
      {...config.axiosConf(token), ...(data && {params: data})}
    );
    return request.then(callback.success).catch(callback.errorConn);
  },
  post: (uri, token, data, version = "v1", response_type = "") => {
    const request = Axios.post(
      config.permisosApi + version + uri,
      data,
      config.axiosConf(token, response_type)
    );
    return request.then(callback.success).catch(callback.errorConn);
  },
  put: (uri, token, data, version = "v1") => {
    const request = Axios.put(
      config.permisosApi + version + uri,
      data,
      config.axiosConf(token)
    );
    return request.then(callback.success).catch(callback.errorConn);
  },
  patch: (uri, token, data, version = "v1") => {
    const request = Axios.patch(
      config.permisosApi + version + uri,
      data,
      config.axiosConf(token)
    );
    return request.then(callback.success).catch(callback.errorConn);
  },
  delete: (uri, token, version = "v1") => {
    const request = Axios.delete(
      config.permisosApi + version + uri,
      config.axiosConf(token)
    );
    return request.then(callback.success).catch(callback.errorConn);
  }
};
