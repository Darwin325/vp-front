<template>
  <div id="page-homeapproval" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-approval py-3">
        <div class="container">
          <p class="title-1 mb-0">SOLICITUD PERMISO SINDICAL - {{this.$route.params.id}}</p>
          <div class="row">
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <div class="cont-approval-text d-flex flex-column justify-content-around mt-0 mt-md-1">          
                <!-- .cont-title -->
                <form
                  action="#"
                  class="form-approval mt-5 mb-5 mb-md-5 d-flex flex-column flex-md-row align-items-center"          >
                  
                      <div role="tablist">

                          <table class="tabla1">
                            <thead>
                              <tr>
                                <th class="td1" rowspan="3">INFORMACIÓN DE TIQUETES:</th>                                
                                <th class="td2">Destino</th>
                                <th class="td2">Hora sugerida</th>
                                <th class="td2">Vuelta sugerida</th>
                              </tr>
                              <tr>                                
                                <td class="td3">{{this.request.data.license_employees[0].ticket.destination}}</td>
                                <td class="td3">{{this.request.data.license_employees[0].ticket.departureTime}}</td>
                                <td class="td3">{{this.request.data.license_employees[0].ticket.returnTime}}</td>
                              </tr>
                              <tr>
                                <td class="td3" colspan="3">Ver fechas individualizadas en la carta de aprobación </td>
                              </tr>
                            </thead>
                          </table>
                        <b-card no-body class="mb-1" style="width: 530px !important;">
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-1 variant="info">                              
                              <img v-bind:src="require('@/assets/images/icons/'+img1)"> 
                               1. Carga de tiquetes
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          
                          <b-collapse id="accordion-1" visible accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              
                              <b-table :items="filas" :fields="campos" :bordered="bordered" hover>
                                
                                <template v-slot:cell(Permiso)="row">
                                  <div class="text-center">
                                    <img class="img1" v-bind:src="require('@/assets/images/icons/'+row.item.permiso)">
                                  </div>
                                </template>
                                
                                <template v-slot:cell(Tiquetes)="row">                                  
                                  <div class="row">
                                    <div class="col-6 text-right">
                                      <b-form-checkbox v-model="checked" :name="row.item.tiquete" switch>
                                      </b-form-checkbox>
                                    </div>
                                    <div class="col-6 text-left">
                                      <img class="img1" src="@/assets/images/icons/clip.svg">
                                    </div>                                                                          
                                  </div>                                  
                                </template>
                                
                                <template v-slot:cell(Acciones)="row">                                  
                                  <div class="row">
                                    <div class="col-6 text-right">                                    
                                      <img class="img1" src="@/assets/images/icons/up.svg">
                                      <a :href="row.item.id">Cargar</a>
                                    </div>                                  
                                    <div class="col-6 text-left">
                                      <img class="img1" src="@/assets/images/icons/see.svg">
                                      <a :href="row.item.id">Ver</a>
                                    </div>                                  
                                  </div>
                                </template>
                              </b-table>                                
                              
                            </b-card-body>
                          </b-collapse>
                        
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-2 variant="info">
                              <img v-bind:src="require('@/assets/images/icons/'+img2)"> 
                              2. Comentarios
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-2" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>    
                                <div class="row">                 
                                  <div class="col-12 mb-md-5">
                                    <textarea class="form-control" @change="changeIcon(2)" v-model="comentarios" placeholder="Ingresar comentario..." rows="5"></textarea>
                                  </div>
                                </div>
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>                          
                        </b-card>
                        <div class="row">
                          <div class="col-12 pt-5" align="center">
                            <button class="button2">                            
                            <img class="img1" src="@/assets/images/icons/saveWhite.svg">
                            Guardar
                            </button>
                          </div>                            
                        </div>
                      </div>                                    
                </form>          
              </div>            
            </div>
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <div class="row">
                <div class="col-12">
                  <img align="center" width="520" height="100" src="@/assets/images/requests/letterHeader.png" alt="">
                </div>
              </div>
              <div class="row">
                <div class="col-12">
                  <p class="p1"><br>
                    Barranquilla, 20 de Agosto de 2020<br>
                    Sres. <br>
                    Bavaria S.A<br>
                    <b>{{bp}}</b>
                    <br>
                    Ref: Permisos Sindicales Cordial<br>
                    Cordial Saludo<br>
                    Jorge Armando Mejía Cervera, presidente del Sindicato nacional de 
                    industria de trabajadores de las ramas agroalimentaria, bebidas, 
                    alimentos, afines y similares de Colombia, “SINALTRAEMSICOL” me 
                    dirijo a ustedes para informarles que el día <b>{{fechaIni}}</b> con motivo de 
                    <b>{{motivoPermiso}}</b> haremos uso de nuestros permisos sindicales 
                    para los siguientes socios:<br>
                    {{colabo1}} {{idSharp1}} {{colabo2}} {{idSharp2}} {{colabo3}} {{idSharp3}} {{colabo4}} {{idSharp4}} {{colabo5}} {{idSharp5}} {{colabo6}} {{idSharp6}}<br><br>
                    De acuerdo al artículo 57 del código laboral, artículo 38 y 39 de 
                    la constitución política de Colombia, artículos 353, 354, 405, 467, 
                    468, 475 del CST y el convenio 87 y 98 de la OIT.<br>
                    Agradezco la atención prestada y quedo atento a su pronta respuesta.<br>
                    Cordialmente.
                  </p>
                </div>
              </div>
              <div class="row">
                <div class="col-12">
                  <img align="center" width="520" height="100" src="@/assets/images/requests/footter.png" alt="">
                </div>
              </div>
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
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "HomeApproval",
  components: {
    MainBarMenu,
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      bp: '',      
      comentarios: '',
      horaRegreso: '',
      infoAdicional: '',
      img1: 'circle-clock.svg',
      img2: 'circle-clock.svg',
      
      campos: [ 
        { key: 'Colaboradores', class: 'text-left'  }, 
        { key: 'Origen', class: 'text-center'   }, 
        { key: 'Tiquetes', class: 'text-center'  }, 
        { key: 'Acciones', class: 'text-center'  }
      ],
      filas: [
        { id: 1, Colaboradores: 'Jorge Armando Mejia', permiso:'circle-check.svg',  tiquetes: true},
        { id: 2, Colaboradores: 'Diego Camilo Franco', permiso:'deny.svg',  tiquetes: false},
        { id: 3, Colaboradores: 'Johann Susa', permiso:'circle-check.svg',  tiquetes: true},
        { id: 4, Colaboradores: 'Carlos Martinez', permiso:'deny.svg',  tiquetes: false}
      ]
    };
  },
  beforeMount() {
    this.actGetRequest(this.$route.params.id)
  },
  computed: {
    ...mapState("modCore", ["user"]),
    ...mapState("modApproval", ["request"]),
  },
  methods:{
    ...mapActions("modApproval", [
      "actGetRequest",
    ]),

    changeIcon(key){          
      switch(key){
        case 1: if(this.bp && this.fechaIni && this.fechaFin && this.motivoPermiso){
                  this.img1 = 'circle-check.svg';                      
                }
                else{
                  this.img1 = 'circle-clock.svg';
                }
                break;
        case 2: if(this.comentarios){
                  this.img2 = 'circle-check.svg';
                }
                else{
                  this.img2 = 'circle-clock.svg';
                }
                break;            
      }                    
    }
  }
};
</script>

<style lang="scss">
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-approval {
  .title-1 {
        font-size: 24px;
        font-weight: bold;
        color: #1C3A4E;
      }
  .cont-approval-text {    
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
    .form-approval {
      .form-group-req {
        label {
          position: absolute;
          color: #454545;
          font-size: 12px;
          background-color: #E9ECEE;
          padding: 4px;
          top: -16px;
          left: 10px;
        }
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
      tr{
        font-family: "Open Sans";
        font-style: normal;
        font-weight: normal;
        font-size: 12px;
        line-height: 16px;
        color: #454545;
        padding-left: 5%;
      }
      .p2 {
        font-family: "Open Sans";
        font-style: normal;
        font-weight: normal;
        font-size: 12px;
        line-height: 16px;
        color: #454545;
        padding-left: 5%;
      }
      .p3 {
        font-family: "Open Sans";
        font-style: normal;
        font-weight: normal;
        font-size: 8px;
        line-height: 8px;
        color: #303030;
      }
    }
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
  .p1 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 11px;
    line-height: 22px;
    color: #888888
  }
  .tabla1{  
    border-radius: 5px;
    border: 3px solid #1C3A4E;
    border-color: #1C3A4E;  
    -moz-border-radius: 6px;
    border-collapse: separate;
    border-spacing: 0px;
    width: 530px
  }
  .collapsed > .when-opened,
      :not(.collapsed) > .when-closed {
          display: none;
      }
  .img1 {
    width: 18px;
    height: 18px;
    //position: absolute;
    left: 100%;
    top: 100%; 
    //margin-left: -9px;
    //margin-top: 9px;
    float: center;
    //clear: center;
  }
  .centerImg1 {
    width: 16px;
    height: 16px;
    //position: absolute;
    //left: 50%;
    top: 100%; 
    //margin-left: -8px;
    //margin-top: 8px;
    float: right;
    //clear: center;
  }
}
</style>