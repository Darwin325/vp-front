import axios from 'axios'

import config from './config'

/*
    methods
 */
 function get(
     url
     ,token
     ,version = 'v1'
     ,data = null
 ) {
     version = validVersion(version)
     return axios.get(
         config.baseURLAPI.concat(`${version}${url}`)
         ,{
             ...config.config(token)
             ,...(data && {
                 params: data
             })
         }
     )
 }

function post(
    url
    ,token
    ,data
    ,version = 'v1'
    ,responseType = ''
) {
    version = validVersion(version)
    return axios.post(
        config.baseURLAPI.concat(`${version}${url}`)
        ,data
        ,config.config(
            token
            ,responseType
        )
    )
}

 /*
    valid if object in attribute version
  */
function validVersion(version)
{
    return typeof version === 'object' ? 'v1' : version
}


 /*
    export default
  */
export default {
    get,
    post
}