<script>
  import {map_query} from '../core/functions/map-path-query'
  import Axios from '../services/axiosPermisos'


  export default {
    computed: {
    }
    , methods: {
      test () {
        const state = this.randomSTR()
        localStorage.setItem('algo', state)
        const query_params = {
          client_id: '9a144ccf-1a48-4bc8-8e97-67e168838ce5'
          , response_type: 'code'
          , redirect_uri: 'http://localhost:8080/auth/callback'
          , scope: 'openid'
          , state
        }
        const url = 'https://alternadev.isaframe.com/oauth/authorize'.concat(map_query(query_params))
        alert(url)
        window.open(url, '_blank')
        // window.location = 'https://auth-dev.somosmaz.com/oauth/authorize'.concat(map_query(query_params))
        // await fetch('').then()
      }
      , randomSTR: (long = 40) => {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
        let result = ''
        for (let i = 0; i < long; i++) {
          const index = Math.floor(Math.random() * characters.length)
          result += characters.charAt(index)
        }
        return result
      }

      , async secondRequest () {
        const params = {
          grant_type: 'authorization_code'
          , client_id: '9a144ccf-1a48-4bc8-8e97-67e168838ce5'
          , client_secret: 'A3kib8L07ZESL4OAtTcRYMArwy9iVwu1258lLRdZ'
          , redirect_uri: 'http://localhost:8080/auth/callback'
          , code: this.$route.query.code || null
        }
        console.log(this.$route.query.code)
        await Axios.prueba('https://alternadev.isaframe.com/oauth/token', params)

      }
    }
  }
</script>

<template>
  <b-container>
    <b-row>
      <b-col>
        hello sso
        <b-button @click.prevent="test">
          test
        </b-button>
        <br>
        <b-button @click.prevent="secondRequest">
          paso dos
        </b-button>
      </b-col>
    </b-row>
  </b-container>
</template>

<style scoped lang="scss">

</style>