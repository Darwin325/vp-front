<template>
  <div id="sve" class="d-flex">
    <MainBarMenuV2/>
    <div class="header-top">
      <div class="container-fluid">
        <HeadingUser />
      </div>
    </div>
    <div class="layout-content container-fluid mt-5">
      <div class="row mt-5">
        <div class="col-10 mx-auto my-5">
          <div class="align-items-center">
            <h2 class="m-0">
              <strong>
                Sistema de vigilancia epidemiológico
              </strong>
            </h2>
          </div>
          <p class="mt-1">:tachuela_redonda:{{ currentUserLocation }} </p>
          <div class="col-12  mx-auto  mt-4">
            <div class="baseline_box" id="baseline_box1" @click="changeborder1(true)" @blur="changeborder1(false)">
              <b-form-select class="mt-4 mb-1 SelectCategoria" v-model="selectSve" :options="optionsSve" @change="changeSVE"></b-form-select>
              <label class="label-helper" for="SelectCategoria">Categoria</label>
            </div>
            <Tables v-if="selectSve == 'GES' || selectSve == 'potencialRisk'" ref="tables" :risk="(selectSve == 'potencialRisk'?true:false)"/>
            <Diagnostics v-if="selectSve == 'diagnosticsRegister'" />
          </div>
          <!-- <div class="col-10 mx-auto my-5">
              <b-form-select class="col-md-4 col-sm-12 mt-4 input-vp2" v-model="selectSve" :options="optionsSve" @change="changeSVE"></b-form-select>
              <Tables v-if="selectSve == 'GES' || selectSve == 'potencialRisk'" ref="tables" :risk="(selectSve == 'potencialRisk'?true:false)"/>
              <Diagnostics v-if="selectSve == 'diagnosticsRegister'" />
          </div> -->
        </div>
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
    },
    changeborder1(cambio) {
      if (cambio) {
        document.getElementById("baseline_box1").style.borderColor = "#5D5FEF";
      } else {
        document.getElementById("baseline_box1").style.borderColor = "#78909C";
      }
    },
  }
}
</script>
<style lang="scss">
#sve{
  .input-vp2, button{
    padding: 10px 10px;
    font-size: 15px;
    height: 40px;
    // border-radius: 10px;
  }
  /*button{
    padding: 0 10px;
  }*/
  .vs__dropdown-toggle{
    font-size: 15px;
    height: 50px;
    border-radius: 10px;
    input{
      margin-top:0px
    }
  }
}
.header-top{
  background-color: #F8FCFF;
  width: 100%;
  position: fixed;
  border-width: 0 0 4px 0;
  border-style: solid;
  border-image: linear-gradient(to left, #00A4AC, #00A4AC, #13CCD6) 1;
  z-index: 9;
}
.SelectCategoria {
  border: none !important;
  position: static;
  //width: 412px;
  height: 28px;
  left: calc(50% - 412px/2);
  top: calc(50% - 28px/2);
  background: #FFFFFF;
  /* body regular */
  font-family: Ubuntu;
  font-style: normal;
  font-weight: normal;
  font-size: 16px !important;
  line-height: 28px;
  /* content/03 */
  color: #78909C;
  /* Inside auto layout */
  align-self: stretch;
  flex-grow: 1;
  //margin: 8px;
  border: 0;
  &:focus,
  &:active {
    outline: 0;
    border: 0;
    appearance: none;
    -moz-appearance: none;
    -webkit-appearance: none;
    box-shadow: none;
  }
}
.SelectCategoria:valid+.label-helper {
  color: #78909C;
  opacity: 1;
}
.SelectCategoria:focus+.label-helper,
.SelectCategoria:active+.label-helper {
  color: #5D5FEF;
  opacity: 1;
}
.baseline_box {
  width: 383px !important;
  margin-top: 60px;
}
</style>