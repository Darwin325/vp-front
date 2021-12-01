<template>
   <div id="sve" class="d-flex">
    <MainBarMenuV2/>
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="col-10 mx-auto my-5">
          <b-form-select class="col-md-4 col-sm-12 mt-4 input-vp2" v-model="selectSve" :options="optionsSve"></b-form-select>

          <Tables/>

      </div>
    </div>
   </div>  
</template>

<script>
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import Tables from "./tableSve&Risk.vue"
export default {
    components: {
    MainBarMenuV2,
    HeadingUser,
    Tables
  },
  data() {
      return {
          selectSve:null,
          optionsSve:[
              {value:null,text:'Seleccione un SVE'},
              {value:'diagnosticsRegister',text:'Registro de diagósticos'},
              {value:'GES',text:'GES'},
              {value:'potencialRisk',text:'Riesgo Potencial'}
        ],
      }
  },
}
</script>

<style lang="scss">
#sve{
    .input-vp2, button{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;

    }
}
</style>