<template>
   <div id="sve" class="d-flex">
    <MainBarMenuV2/>
    <div class="layout-content container-fluid">
      <HeadingUser />
      <div class="content-loader" v-if="loading">
          <!--div id="loader"></div-->
          <div id="loader2"></div>
          <div class="cssload-dots">
            <div class="cssload-dot"></div>
            <div class="cssload-dot"></div>
            <div class="cssload-dot"></div>
            <div class="cssload-dot"></div>
            <div class="cssload-dot"></div>
          </div>
        </div>git 
      <div class="col-10 mx-auto my-5">
          <b-form-select class="col-md-4 col-sm-12 mt-4 input-vp2" v-model="selectSve" :options="optionsSve" @change="changeSVE"></b-form-select>

          <Tables v-if="selectSve == 'GES' || selectSve == 'potencialRisk'" ref="tables" :risk="(selectSve == 'potencialRisk'?true:false)"/>
          <Diagnostics v-if="selectSve == 'diagnosticsRegister'" />

      </div>
    </div>
   </div>  
</template>

<script>
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import Tables from "./tableSve&Risk.vue"
import Diagnostics from "./formDiagnostics.vue"
import {mapState} from 'vuex'
export default {
    components: {
    MainBarMenuV2,
    HeadingUser,
    Tables,
    Diagnostics
  },
  data() {
      return {
          selectSve:null,
          optionsSve:[
              {value:null,text:'Seleccione la tarea'},
              {value:'diagnosticsRegister',text:'Registro de diagósticos'},
              {value:'GES',text:'GES'},
              {value:'potencialRisk',text:'Riesgo Potencial'}
        ],
      }
  },
  beforeMount(){
      if(this.newDiagnosticFromOtherComponent){
          this.selectSve = 'diagnosticsRegister'
      }
  },
  computed:{
      ...mapState("modDiagnostics", [
            "newDiagnosticFromOtherComponent"
        ]),
  },
  methods: {
      changeSVE(){
          if(this.selectSve == 'diagnosticsRegister'){
              return
          }else{
          let data = {
            type: 'administrative',
            };
          this.$refs.tables.loadRows(data)
          }
      }
  },
}
</script>

<style lang="scss">
#sve{
    .input-vp2, button{
        padding: 10px 10px;
        font-size: 15px;
        height: 40px;
        border-radius: 10px;
    }
    .vs__dropdown-toggle{
                font-size: 15px;
                height: 50px;
                border-radius: 10px;
                input{
                    margin-top:0px
                }
            }
}
</style>