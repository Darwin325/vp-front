// const permisos = 'http://permisos-sindicalesdev.52.248.91.44.nip.io';
//const permisos = 'http://c34a286b5f88.ngrok.io';
const permisos = 'http://localhost:8000';

export default {
    permisosURL: permisos,
    permisosApi: permisos + '/api/v1',
    axiosConf: (token) => {
        const config = {
            headers: { 
                'Content-type': 'multipart; form-data; application/json; multipart/form-data; charset=utf-8',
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