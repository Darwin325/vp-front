<template>
  <div id="page-homerequest" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-request py-3">
        <div class="container">
          <p class="title-3 mb-0">NUEVA SOLICITUD: PERMISO SINDICAL</p>
          <div class="row">
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <div class="cont-request-text d-flex flex-column justify-content-around mt-0 mt-md-1">          
                <!-- .cont-title -->
                <form
                  action="#"
                  class="form-request mt-5 mb-5 mb-md-5 d-flex flex-column flex-md-row align-items-center"          >
                  
                      <div role="tablist">
                        <b-card no-body class="mb-1" style="width: 530px !important;">
                          <!--b-card-header header-tag="header" class="cont-title" role="tab">                            
                          </b-card-header-->
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button block v-b-toggle.accordion-1 variant="info">
                              
                              <!--img align="left" width="20" height="20" src="@/assets/images/icons/circle-check.svg"-->
                              <!--img v-bind:src="'/media/avatars/' + joke.avatar" /--> 
                              <img v-bind:src="require('@/assets/images/icons/'+img1)"> 
                               Datos generales para la Solicitud:
                              <span class="when-opened">                            
                                <img class="centerImg" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-1" visible accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <!--b-card-text-->   
                                <div class="row">
                                  <div class="col-4 mb-md-5">
                                    <p>Business Partner:</p>
                                  </div>
                                  <div class="col-8 mb-md-5">
                                    <select v-model="bp" @change="changeIcon(1)" class="custom-select mb-3">
                                      <option disabled value="">--Seleccione--</option>
                                      <option value="George Washington">George Washington</option>
                                      <option value="John Adams">John Adams</option>
                                      <option value="Thomas Jefferson">Thomas Jefferson</option>
                                      <option value="James Madison">James Madison</option>
                                    </select>
                                  </div>
                                </div>
                                <div class="row">                 
                                  <div class="col-4">
                                    <p class="mb-md-0">Fecha Permiso:</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="mb-md-0">Inicio</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="mb-md-0">Fin</p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-4 mb-md-5 p2">
                                    <input id="p-dia" class="form-check-input" type="checkbox">
                                    <p>Solo un dia de permiso</p>
                                  </div>
                                  <div class="col-4 mb-md-5">
                                    <b-form-datepicker  @change="changeIcon(1)" v-model="fechaIni" class="mb-2"></b-form-datepicker>                          
                                  </div>
                                  <div class="col-4 mb-md-5">
                                    <b-form-datepicker  @change="changeIcon(1)" v-model="fechaFin" class="mb-2"></b-form-datepicker>
                                  </div>                        
                                </div>
                                <div class="row">                 
                                  <div class="col-4">
                                    <p class="mb-md-0">Motivo del permiso:</p>
                                  </div>
                                  <div class="col-8">
                                    <textarea v-model="motivoPermiso" @change="changeIcon(1)" class="form-control" placeholder="Escribe el motivo..." rows="3"></textarea>
                                  </div>                        
                                </div>
                              <!--/b-card-text-->                  
                            </b-card-body>
                          </b-collapse>
                        
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button block v-b-toggle.accordion-2 variant="info">
                              <img v-bind:src="require('@/assets/images/icons/'+img2)"> 
                              Para quien solicitas el permiso:
                              <span class="when-opened">                            
                                <img class="centerImg" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-2" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>    
                                <div class="row">                 
                                  <div class="col-8">
                                    <p>Colaboradores:</p>
                                  </div>
                                  <div class="col-4">
                                    <p>ID Sharp:</p>
                                  </div>                        
                                </div>                                                                 
                                <div class="row">                 
                                  <div class="col-8">
                                    <input type="text" @change="changeIcon(2)" v-model="colabo1" class="form-control" id="">
                                  </div>
                                  <div class="col-4">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp1" class="form-control" id="">
                                  </div>                        
                                </div>
                                <div class="row">                 
                                  <div class="col-8">
                                    <input type="text" @change="changeIcon(2)" v-model="colabo2" class="form-control" id="">
                                  </div>
                                  <div class="col-4">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp2" class="form-control" id="">
                                  </div>                        
                                </div>
                                <div class="row">                 
                                  <div class="col-8">
                                    <input type="text" @change="changeIcon(2)" v-model="colabo3" class="form-control" id="">
                                  </div>
                                  <div class="col-4">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp3" class="form-control" id="">
                                  </div>                        
                                </div>
                                <div class="row">                 
                                  <div class="col-8">
                                    <input type="text" @change="changeIcon(2)" v-model="colabo4" class="form-control" id="">
                                  </div>
                                  <div class="col-4">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp4" class="form-control" id="">
                                  </div>                        
                                </div>
                                <div class="row">                 
                                  <div class="col-8">
                                    <input type="text" @change="changeIcon(2)" v-model="colabo5" class="form-control" id="">
                                  </div>
                                  <div class="col-4">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp5" class="form-control" id="">
                                  </div>                        
                                </div>
                                <div class="row">                 
                                  <div class="col-8">
                                    <input type="text" @change="changeIcon(2)" v-model="colabo6" class="form-control" id="">
                                  </div>
                                  <div class="col-4">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp6" class="form-control" id="">
                                  </div>                        
                                </div>
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>

                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button block v-b-toggle.accordion-3 variant="info">
                              
                              <img v-bind:src="require('@/assets/images/icons/'+img3)"> 
                              Información de los tiquetes:
                              <span class="when-opened">                            
                                <img class="centerImg" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg" height="20" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-3" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>   
                                <div class="row">
                                  <div class="col-4 mb-md-5">
                                    <p>Destino:</p>
                                  </div>
                                  <div class="col-8 mb-md-5">
                                    <input type="text" @change="changeIcon(3)" v-model="destino" placeholder="Escribe el destino..." class="form-control">
                                  </div>
                                </div>
                                <div class="row">                 
                                  <div class="col-4">
                                    <p class="mb-md-0">Horario sugeridos:</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="mb-md-0">Ida</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="mb-md-0">Regreso</p>
                                  </div>
                                </div>
                                <div class="row">    
                                  <div class="col-4">
                                    <p class="mb-md-0"></p>
                                  </div>                        
                                  <div class="col-4 mb-md-5">
                                    <b-form-timepicker @input="changeIcon(3)" v-model="horaIda" locale="es"></b-form-timepicker>
                                  </div>
                                  <div class="col-4 mb-md-5">
                                    <b-form-timepicker @input="changeIcon(3)" v-model="horaRegreso" locale="es"></b-form-timepicker>
                                  </div>                        
                                </div>
                                <div class="row">                 
                                  <div class="col-4">
                                    <p class="mb-md-0">Recordatorio de viáticos:</p>
                                  </div>
                                  <div class="col-8 custom-control custom-switch">No                                    
                                    <input type="checkbox" class="custom-control-input mb-md-5" id="si">
                                    <label class="custom-control-label" for="si">Si</label>
                                  </div>                        
                                </div>
                                <div class="row">                 
                                  <div class="col-4">
                                    <p class="mb-md-0"></p>
                                  </div>
                                  <div class="col-8">
                                    <p class="mb-md-0">Esto solo le recordará al colaborador solicitar sus viaticos por Mobilexpense cuando consulte su Virtual Partner</p>
                                  </div>                        
                                </div>
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>

                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button block v-b-toggle.accordion-4 variant="info">
                              <img v-bind:src="require('@/assets/images/icons/'+img4)"> 
                              Información adicional:
                              <span class="when-opened">                            
                                <img class="centerImg" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-4" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>   
                                <div class="row">
                                  <div class="col-12 mb-md-5">
                                    <textarea class="form-control" @change="changeIcon(4)" v-model="infoAdicional" placeholder="Escribe un mensaje adicional para el aprobador..." rows="10"></textarea>
                                  </div>                            
                                </div>                          
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>

                        </b-card>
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
                  <p class="p3"><br>
                    Barranquilla, 20 de Agosto de 2020<br>
                    Sres. <br>
                    Bavaria S.A<br>
                    <b>{{bp}}</b>
                    <br><br>
                    Ref: Permisos Sindicales Cordial<br><br>
                    Cordial Saludo<br>
                    Jorge Armando Mejía Cervera, presidente del Sindicato nacional de 
                    industria de trabajadores de las ramas agroalimentaria, bebidas, 
                    alimentos, afines y similares de Colombia, “SINALTRAEMSICOL” me 
                    dirijo a ustedes para informarles que el día <b>{{fechaIni}}</b> con motivo de 
                    <b>{{motivoPermiso}}</b> haremos uso de nuestros permisos sindicales 
                    para los siguientes socios:<br><br>
                    {{colabo1}} {{idSharp1}}<br>
                    {{colabo2}} {{idSharp2}}<br>
                    {{colabo3}} {{idSharp3}}<br>
                    {{colabo4}} {{idSharp4}}<br>
                    {{colabo5}} {{idSharp5}}<br>
                    {{colabo6}} {{idSharp6}}<br><br>
                    De acuerdo al artículo 57 del código laboral, artículo 38 y 39 de 
                    la constitución política de Colombia, artículos 353, 354, 405, 467, 
                    468, 475 del CST y el convenio 87 y 98 de la OIT.<br><br>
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
//import HeadingUser from "@/components/user/HeadingUser.vue";

export default {
  name: "HomeOnBoarding",
  components: {
    MainBarMenu,
    //HeadingUser,    
  },
  data() {
    return {      
      bp: '',
      fechaIni: '',
      fechaFin: '',
      motivoPermiso: '',
      colabo1: '',
      idSharp1: '',
      colabo2: '',
      idSharp2: '',
      colabo3: '',
      idSharp3: '',
      colabo4: '',
      idSharp4: '',
      colabo5: '',
      idSharp5: '',
      colabo6: '',
      idSharp6: '',
      destino: '',
      horaIda: '',
      horaRegreso: '',
      infoAdicional: '',
      img1: 'circle-clock.svg',
      img2: 'circle-clock.svg',
      img3: 'circle-clock.svg',
      img4: 'circle-clock.svg'
    };
  }, 
  methods:{
      changeIcon(key){
          //alert(this.horaIda);
          switch(key){
            case 1: if(this.bp && this.fechaIni && this.fechaFin && this.motivoPermiso){
                      this.img1 = 'circle-check.svg';                      
                    }
                    else{
                      this.img1 = 'circle-clock.svg';
                    }
                    break;
            case 2: if(this.colabo1 && this.idSharp1 || this.colabo2 && this.idSharp2 || this.colabo3 && this.idSharp3 || this.colabo4 && this.idSharp4 || this.colabo5 && this.idSharp5 || this.colabo6 && this.idSharp6){
                      this.img2 = 'circle-check.svg';
                    }
                    else{
                      this.img2 = 'circle-clock.svg';
                    }
                    break;  
            case 3: if(this.destino && this.horaIda && this.horaRegreso){
                      this.img3 = 'circle-check.svg';
                    }
                    else{
                      this.img3 = 'circle-clock.svg';
                    }
                    break;          
            case 4: if(this.infoAdicional){
                      this.img4 = 'circle-check.svg';
                    }
                    else{
                      this.img4 = 'circle-clock.svg';
                    }
                    break; 
          }
          
          //this.isLoading = !this.isLoading;
      }
  }
};
</script>

<style lang="scss">
.page-request {
  .title-3 {
        font-size: 24px;
        font-weight: bold;
      }
  .cont-request-text {    
    .cont-title {
      color: #1c3a4e;
      .title-1 {
        font-size: 40px;
        font-weight: bold;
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
    .form-request {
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
      button {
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
      .p1 {
        font-family: "Open Sans";
        font-style: normal;
        font-weight: 600;
        font-size: 12px;
        line-height: 22px;
        color: #454545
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
}
.collapsed > .when-opened,
    :not(.collapsed) > .when-closed {
        display: none;
    }
.centerImg {
   width: 16px;
   height: 16px;
   //position: absolute;
   //left: 50%;
   top: 100%; 
   //margin-left: -8px;
   //margin-top: 8px;
   float: right;
   //clear: right;
}
</style>