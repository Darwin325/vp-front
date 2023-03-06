const baseURL = process.env.VUE_APP_URL_API

function config (requiredToken = true,
                 responseType = ''
) {
    /*
        if exist token
     */
    const configHeaders = headers()
    if(
        requiredToken && localStorage.getItem('token') != null
    ) {
        configHeaders.headers.Authorization = 'Bearer ' + localStorage.getItem('token')
    }

    /*
     type of response
     */
    if(
        listType()[responseType]
    ) {
        configHeaders.responseType = listType()[responseType]
    }
    return configHeaders
}

/*
  config headers axios
 */
function headers ()
{
    return {
        headers: {
            'Content-type': 'multipart; form-data; application/vnd.api+json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET',
            'Access-Control-Allow-Headers': '*',
            'cache-control': 'no-cache',
            'Authorization': '',
            'Accept' : 'application/vnd.api+json',
        }
    }
}

/*
 types of response
 */
function listType ()
{
    return {
        arraybuffer: 'arraybuffer',
        document: 'document',
        text: 'text',
        stream: 'stream',
        blob: 'blob'
    }
}

/*
 export instance
 */

export default  {
    baseURL,
    baseURLAPI: baseURL.concat('/api/'),
    config
}