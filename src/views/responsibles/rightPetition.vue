<template>
  <div id="page-rightpetition" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-rightpetition py-0">
        <div class="container">
          <p class="title-1 mb-0 mt-0">DERECHO DE PETICIÓN - DP0012 </p>
          <div class="row">
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <div class="cont-rightpetition-text d-flex flex-column justify-content-around mt-0 mt-md-0">
                <!-- .cont-title -->
                <form
                  action="#"
                  class="form-rightpetition mt-1 mb-1 mb-md-5 d-flex flex-column flex-md-row align-items-center">
                    <!--div v-if="loading" id="loader"></div-->
                    <div role="tablist">
                      <div class="row col-6">
                        <table class="tabla1">
                          <thead>
                            <tr>
                              <th class="td1">INFORMACIÓN:</th>                                
                              <th class="td2">Radicado 79854169 </th>
                              <th class="td2">12/11/2020</th>
                              <th class="td2">Cervecería Tocancipá</th>
                            </tr>
                          </thead>
                        </table>
                      </div>
                      <div class="row">
                        <div class="col-12 mt-2">
                          <p class="p1">
                            <b>Selecciona cada etapa</b> para ver su documentación
                          </p>
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-12 mt-1">
                          <img v-show="stateProcess == 0" src="@/assets/images/icons/bar1.svg">
                          <img v-show="stateProcess == 1" src="@/assets/images/icons/bar1Green.svg">
                          <a href="#" v-on:click="stateProcess = 0">
                            <img v-show="stateProcess == 0" src="@/assets/images/icons/circle1.svg">
                            <img v-show="stateProcess == 1" src="@/assets/images/icons/circle1Green.svg">
                          </a>
                          
                          <img v-show="stateProcess == 0" src="@/assets/images/icons/grayBar.svg">
                          <img v-show="stateProcess == 1" src="@/assets/images/icons/orangeBar.svg">

                          
                          <a href="#" v-on:click="stateProcess = 1">
                            <img v-show="stateProcess == 0" src="@/assets/images/icons/circle2.svg">
                            <img v-show="stateProcess == 1" src="@/assets/images/icons/circleOrange2.svg">
                          </a>
                          
                          <img v-show="stateProcess == 0" src="@/assets/images/icons/grayBar.svg">
                          <img v-show="stateProcess == 1" src="@/assets/images/icons/orangeBar.svg">
                          
                          <img v-show="stateProcess == 0" src="@/assets/images/icons/circle3.svg">
                          <img v-show="stateProcess == 1" src="@/assets/images/icons/circleOrange3.svg">

                          <img src="@/assets/images/icons/grayBar.svg">
                          <img src="@/assets/images/icons/circle4.svg">
                          <img src="@/assets/images/icons/grayBarEnd.svg">
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-3 mt-0 text-right">
                          <p class="p1">
                            Recepción
                          </p>
                        </div>
                        <div class="col-3 mt-0 text-center">
                          <p class="p1">
                            Solicitar información
                          </p>
                        </div>
                        <div class="col-2 mt-0 mr-0 text-center">
                          <p class="p1">
                            Respuesta
                          </p>
                        </div>
                        <div class="col-2 mt-0 ml-3">
                          <p class="p1">
                            Cierre
                          </p>
                        </div>
                      </div>
                      <div class="row">
                        <div class="col-12 mt-0">
                          <b-card no-body  class="mb-0" style="width: 470px !important;">
                            <b-card-header v-show="stateProcess == 0" header-tag="header" class="p-1" role="tab">
                              <b-button class="button1" block v-b-toggle.accordion-1 variant="info">   
                                1. Información del derecho de petición
                                <span class="when-opened">                            
                                  <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                                </span>
                                <span class="when-closed">                            
                                  <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                                </span>
                              </b-button>
                            </b-card-header>
                            
                            <!--b-collapse v-show="stateProcess == 0" id="accordion-1" visible accordion="my-accordion" role="tabpanel"-->
                              <b-card-body v-show="stateProcess == 0">
                                <div class="form-group row">
                                  <label for="inputName" class="col-sm-4 col-form-label p1 text-right mt-0"><b>Nombre solicitante*</b></label>
                                  <div class="col-sm-8 mt-1">
                                    <input type="text" required class="form-control" id="inputName" placeholder="Escribe el nombre del solicitante">
                                  </div>
                                  <label for="inputPassword" class="col-sm-4 col-form-label p1 text-right mt-2"><b>ID solicitante*</b></label>
                                  <div class="col-sm-8 mt-3">
                                    <input type="text" required class="form-control" id="inputPassword" placeholder="Escribe el nit o cédula del solicitante">
                                  </div>
                                  <label for="inputBene" class="col-sm-4 col-form-label p1 text-right mt-1"><b>Beneficiario de la petición</b></label>
                                  <div class="col-sm-8 mt-3">
                                    <input type="text" required class="form-control" id="inputBene" placeholder="Escribe el nit o cédula del beneficiario">
                                  </div>
                                  <label for="inputCla" class="col-sm-4 col-form-label p1 text-right mt-2"><b>Clasificación</b></label>
                                  <div class="col-sm-8 mt-3">
                                    <input type="text" required class="form-control" id="inputCla" placeholder="">
                                  </div>
                                  <label for="inputRes" class="col-sm-4 col-form-label p1 text-right mt-2"><b>Responsable</b></label>
                                  <div class="col-sm-8 mt-3">
                                    <input type="text" required class="form-control" id="inputRes" placeholder="Quién debe responder...">
                                  </div>
                                  <label for="inputDes" class="col-sm-4 col-form-label p1 text-right mt-2"><b>Descripcion*</b></label>
                                  <div class="col-sm-8 mt-3">
                                    <textarea class="form-control" id="inputDes" rows="3"></textarea>
                                  </div>
                                  <div class="col-sm-12 mt-4 mb-0 text-center" style="text-decoration: underline;">
                                    <p class="p1">Guardar</p>
                                  </div>
                                </div>
                              </b-card-body>
                            <!--/b-collapse-->

                            <b-card-header v-show="stateProcess == 1" header-tag="header" class="p-1" role="tab">
                              <b-button class="button1" block v-b-toggle.accordion-2 variant="info">                              
                                2. Información para la respuesta
                                <span class="when-opened">                            
                                  <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                                </span>
                                <span class="when-closed">                            
                                  <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                                </span>
                              </b-button>
                            </b-card-header>
                            <!--b-collapse v-show="stateProcess == 1" visible id="accordion-2" accordion="my-accordion" role="tabpanel"-->
                              <b-card-body v-show="stateProcess == 1">
                                <div class="row text-center">
                                  <div class="col-4">
                                    <p class="p1">Colaborador</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Cargo</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Acciones</p>
                                  </div>
                                </div>
                                <div class="row text-center">
                                  <div class="col-4">
                                    <input type="text"  class="form-control" id="inputRes" placeholder="">
                                  </div>
                                  <div class="col-4">
                                    <input type="text"  class="form-control" id="inputRes" placeholder="">
                                  </div>
                                  <div class="col-4">
                                    <input type="text"  class="form-control" id="inputRes" placeholder="">
                                  </div>
                                </div>                                
                                <div class="col-12 text-right">
                                  <p class="p1">0 Colaboradores en el foro</p>
                                </div>                                
                                <div class="col-12 mt-0 mb-0 text-right" style="text-decoration: underline;">
                                  <p class="p1"><b>+ Añadir participante</b></p>
                                </div>
                                <div class="col-12 mt-0 mb-0 text-center" style="text-decoration: underline;">
                                  <button type="button" class="btn btn-outline-secondary rounded-pill">Ver foro de información</button>
                                </div>
                              </b-card-body>
                            <!--/b-collapse-->
                          </b-card>                          
                        </div>
                        <small v-show="error.flag" class="alert-danger">{{ error.message }}</small>
                      </div>
                    </div>
                </form>          
              </div>
              <div>
                <b-modal 
                  ref="my-modal" 
                  hide-footer
                  centered
                  title="Atención al mensaje:"
                  no-close-on-backdrop
                  @hidden="hideModal">
                  <div class="d-block text-center">
                    <h3>{{this.msjModal}}</h3>
                  </div>
                  <b-button class="mt-3" variant="outline-danger"
                    block 
                    @click="hideModal">
                      Cerrar
                  </b-button>
                </b-modal>
              </div>
            </div>
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <!--TemplateLetter 
                :key="keyComponent"
                :id = "this.$route.params.id"
              /-->
            </div>
          <!-- .col -->
          </div>
        <!-- .row -->
        </div>
      <!-- .layout-content -->
      </div>
    </div>
  </div>
  <!-- #page-request -->
</template>

<script>
//import TemplateLetter from "./TemplateLetter.vue";
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import { mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "RightPetition",
  components: {
    MainBarMenu,
    //TemplateLetter,
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      success: {
        flag: false,
        class: "", //is-valid
        message: "",
      },
      msjModal: "",
      flagPath: false,
      stateProcess: 0,
    };
  },
  computed: {
    ...mapState("modCore", ["user"]),    
  },
  methods:{
    
    formatDateShow(date){
      var d = new Date(date);
      var datestring = d.getDate()+" "+this.monthNames[d.getMonth()+1] +" "+ d.getFullYear();
      return datestring;
    },
    
    showModal(msj,flag) {
        this.msjModal = msj;
        this.flagPath = flag;
        this.$refs['my-modal'].show()
      },
    hideModal() {
        this.$refs['my-modal'].hide()
        if(this.flagPath == 1){
          this.$router.push({ path: '/solicitudes' });
        }
     },
  }
};
</script>

<style lang="scss">
//@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-rightpetition {
  .title-1 {
        font-size: 24px;
        font-weight: bold;
        color: #1C3A4E;
      }
  .cont-rightpetition-text {    
    .cont-title {
      color: #1c3a4e;
      .title-1 {
        font-size: 20px;
        font-weight: bold;
        color: #1c3a4e;
      }
      .title-2 {
        font-weight: bold;
        font-size: 25px;
        line-height: 27px;

        @media (min-width: 768px) {
          font-size: 80px;
          line-height: 80px;
        }
      }
    }
    .form-rightpetition {
      .form-group-req {
        input[type="text"] {
          height: 32px;
          border: 1px solid #454545;
          border-radius: 4px;
          padding: 0 10px;
        }
      }     
      .button1 {
        background: #E9ECEE;
        color: #1C3A4E;
        //border-radius: 50px;
        height: 32px;
        font-size: 16px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        &:hover {
          background: darken(#cddce6, 5);
        }
      }       
      .button2 {
        background: #1C3A4E;
        color: #ffffff;
        border-radius: 50px;
        height: 32px;
        font-size: 16px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        &:hover {
          background: darken(#cddce6, 5);
        }
      }
      .button3 {
        border: none;
        background-color: inherit;
        padding: 5px 10px;
        font-size: 11px;
        cursor: pointer;
        display: inline-block;
        text-decoration: underline;
      }
      .button4 {
        background: #99A6AF;
        color: #ffffff;
        border-radius: 8px;
        height: 32px;
        font-size: 16px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        &:hover {
          background: darken(#99A6AF, 5);
        }
      }
      .button2:hover {background: #eee;}
      .default {color: black;}         
    }
  }
  .tr1{
    font-family: "Open Sans";
    font-style: normal;
    font-weight: normal;
    font-size: 12px;
    line-height: 16px;
    color: #454545;
    padding-left: 5%;
  }   
  .td1 {
    background: #1C3A4E;
    color: #ffffff;
    font-family: "Open Sans";
    font-weight: bold;
    font-size: 12px;
    line-height: 19px;
    padding-left: 1%;
    padding-right: 1%;
    width: 100px;
  }
  .td2 {
    background: #ffffff;
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 13px;
    line-height: 19px;
    width: 95px;
    text-align: center;
  }
  .td3 {
    background: #ffffff;
    color: #303030;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 12px;
    line-height: 25px;
    text-align: center;
  }
  .td4 {
    background: #ffffff;
    color: #303030;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 10px;
    line-height: 12px;
    text-align: center;    
  }
  .td5 {
    background: #ffffff;
    color: #303030;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 12px;
    line-height: 12px;
  }  
  .tabla1{  
    border-radius: 5px;
    border: 3px solid #1C3A4E;
    border-color: #1C3A4E;  
    -moz-border-radius: 6px;
    border-collapse: separate;
    border-spacing: 0px;
    width: 470px
  }
  .p1 {
    color: #1C3A4E;
    font-family: "Open Sans";
    font-weight: normal;
    font-style: normal;
    font-size: 13px;
    line-height: 19px;    
  }
  .collapsed > .when-opened,
      :not(.collapsed) > .when-closed {
          display: none;
      }
  .img1 {
    width: 18px;
    height: 18px;    
    left: 100%;
    top: 100%;     
    float: center;    
  }
  .centerImg1 {
    width: 16px;
    height: 16px;    
    top: 100%;    
    float: right;    
  }
  .mycheck 
  { 
    vertical-align: middle;
    position: relative;
    bottom: 1px;
  }
  /* The switch - the box around the slider */
  .switch {
    position: relative;
    display: inline-block;
    width: 45px;
    height: 19px;
  }

  /* Hide default HTML checkbox */
  .switch input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  /* The slider */
  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ccc;
    -webkit-transition: .4s;
    transition: .4s;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 12px;
    width: 12px;
    left: 4px;
    bottom: 4px;
    background-color: #242424;
    -webkit-transition: .4s;
    transition: .4s;
  }

  input:checked + .slider {
    background-color: green;
  }

  input:focus + .slider {
    box-shadow: 0 0 1px green;
  }

  input:checked + .slider:before {
    -webkit-transform: translateX(26px);
    -ms-transform: translateX(26px);
    transform: translateX(26px);
  }

  /* Rounded sliders */
  .slider.round {
    border-radius: 34px;
  }

  .slider.round:before {
    border-radius: 50%;
  }
  .custom-file-upload {
      border: 1px solid #ccc;
      display: inline-block;
      padding: 1px 2px;
      cursor: pointer;
  }
  input[type="file"] {
    display: none;
  }
  .scrollable {
    overflow: hidden;
    overflow-y: scroll;
    height: calc(30vh - 20px);
  }  
}
</style>