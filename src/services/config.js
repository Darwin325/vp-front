//const permisos = process.env.VUE_APP_URL_API;
const permisos = "http://localhost:8000";
//const permisos = "https://api-dev.virtualpartner.com.co";


export default {
    permisosURL: permisos,
    permisosApi: permisos + '/api/v1',
    axiosConf: (token) => {
        const config = {
            headers: { 
                'Content-type': 'multipart; form-data; application/json; charset=utf-8',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET',
                'Access-Control-Allow-Headers': '*',
                'cache-control': 'no-cache',
                'Authorization': '',
            }
        }
        if (token && localStorage.getItem('token') != null) {
            config.headers.Authorization = 'Bearer ' + localStorage.getItem('token');
        }
        return config;
    },
}