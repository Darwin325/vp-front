<template>
    <div id="sve" class="d-flex">    
        <MainBarMenuV2/>    
        <div class="header-top">    
            <div class="container-fluid">    
                <HeadingUser />    
            </div>    
        </div>
    
        <div class="layout-content container-fluid mt-5">    
            <div class="row p-2 mx-auto">    
                <header-v2 :title="'Sistema de vigilancia epidemiológico'" />    
                <div class="col-12 mx-auto mt-0">    
                    <div class="col-12  mx-auto  mt-4">    
                        <div class="baseline_box" id="baseline_box1">
                            <b-form-select class="ml-1 mt-4 mb-1 select-category"
                                           v-model="selected"
                                           :options="items"/>
                            <label class="label-helper"
                                   for="select-category">
                              Categoria
                            </label>
                        </div>
                        <component :is="selectedComponent"
                                   v-bind="currentProperties"/>
                    </div>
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
import { mapState } from 'vuex'

export default {
  components: {
    MainBarMenuV2
    , HeadingUser
    , Tables
    , Diagnostics
    , HeaderV2: () => import ('../../components/common/header/HeaderV2.vue')
  }
  , data: () => ({
        selected: null
    })
  , computed: {
        ...mapState("modDiagnostics", [
            "newDiagnosticFromOtherComponent"
        ])
      , items () {
          return [
            {
              value: null
              , text: 'Seleccione la tarea'
              , disabled: true
            }
            , {
              value: 'GES'
              , text: 'GES'
            }
            // , {
            //   value: 'potencial-risk'
            //   , text: 'Riesgo Potencial'
            // }
            , {
              value: 'diagnostics-register'
              , text: 'Registro de diagósticos'
            }
          ]
      }
      , selectedComponent () {
          const values = {
            'GES': Tables
            // , 'potencial-risk': Tables
            , 'diagnostics-register': Diagnostics
          }
          return (this.selected in values) ? values[this.selected] : null
      }
      , currentProperties () {
          const values = {
            'GES': {
              risk: false
            }
            // , 'potencial-risk': {
            //   risk: true
            // }
          }
          return (this.selected in values) ? values[this.selected] : null
      }
    }
}
</script>

<style lang="scss" scoped>
#sve {
    .input-vp2,
    button {
        //padding: 10px 10px;
        font-size: 15px; //height: 40px;
        // border-radius: 10px;
    }
    /*button{
    padding: 0 10px;
  }*/
    .vs__dropdown-toggle {
        font-size: 15px;
        height: 50px;
        border-radius: 10px;
        input {
            margin-top: 0px
        }
    }
    .layout-content {
        .select-category {
            border: none !important;
            position: static;
            width: 98% !important;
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
            flex-grow: 1; //margin: 8px;
            border: 0;
            &:focus,
            &:active {
                outline: 0;
                border: 0;
                appearance: none;
                -moz-appearance: none;
                -webkit-appearance: none;
                box-shadow: none !important;
            }
        }
        .select-category:valid+.label-helper {
            color: #78909C;
            opacity: 1;
        }
        .select-category:focus+.label-helper,
        .select-category:active+.label-helper {
            color: #5D5FEF;
            opacity: 1;
        }
        .baseline_box {
            width: 383px !important; //margin-top: 60px;
        }
        #baseline_box1:focus-within {
            border-color: #5D5FEF;
        }
    }
}

/*.header-top{
  background-color: #F8FCFF;
  width: 100%;
  position: fixed;
  border-width: 0 0 4px 0;
  border-style: solid;
  border-image: linear-gradient(to left, #00A4AC, #00A4AC, #13CCD6) 1;
  z-index: 9;
}*/
</style>