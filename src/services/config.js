const permisos = 'http://embajadoresbackstage.52.248.91.44.nip.io';
//const beerOffice = 'https://api.embajadores.com.co';
//const beerOffice = 'http://localhost:8000';

export default {
    permisosURL: permisos,
    permisosApi: permisosURL + '/api/v1',
    axiosConf: (token) => {
        const config = {
            headers: {
                'Content-type': 'application/json; charset=utf-8',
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