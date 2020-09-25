<template>
  <div id="page-homerequest" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <!--HeadingUser/-->      
      <div class="page-request py-3">
        <div class="container">
          <p class="title-3 mb-0">NUEVA SOLICITUD: PERMISO SINDICAL</p>
          <div class="row">
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <div class="cont-request-text d-flex flex-column justify-content-around mt-0 mt-md-1">          
                <!-- .cont-title -->
                <form                  
                  @submit="SendRequest" 
                  onsubmit="return false"
                  class="form-request mt-5 mb-5 mb-md-5 d-flex flex-column flex-md-row align-items-center"          >
                  
                      <div role="tablist">
                        <b-card no-body class="mb-1" style="width: 530px !important;">
                          <!--b-card-header header-tag="header" class="cont-title" role="tab">                            
                          </b-card-header-->
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-1 variant="info">
                              
                              <!--img align="left" width="20" height="20" src="@/assets/images/icons/circle-check.svg"-->
                              <!--img v-bind:src="'/media/avatars/' + joke.avatar" /--> 
                              <img v-bind:src="require('@/assets/images/icons/'+img1)"> 
                               Datos generales para la Solicitud:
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
                              <!--b-card-text-->   
                                <div class="row">
                                  <div class="col-4 mb-md-5">
                                    <p class="p1">Business Partner:</p>
                                  </div>
                                  <div class="col-8 mb-md-5">
                                    <select v-model="bp" @change="changeIcon(1)" class="custom-select mb-3">
                                      <option value="">-- Seleccione Business Partner--</option>
                                      <option v-for="option in bps.data" v-bind:key="option.id" v-bind:value="option.id">
                                        {{ option.name }}
                                      </option>
                                    </select>
                                  </div>
                                </div>
                                <div class="row">                 
                                  <div class="col-4">
                                    <p class="p1">Fecha Permiso:</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Inicio</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Fin</p>
                                  </div>
                                </div>
                                <div class="row">
                                  <div class="col-4 ml-0 mb-md-2">
                                    <p class="p2">
                                      <input id="p-dia" class="mycheck" type="checkbox">
                                      Solo un día de permiso
                                    </p>
                                  </div>
                                  <div class="col-4 mb-md-5">
                                    <b-form-datepicker  
                                      @change="changeIcon(1)" 
                                      v-model="fechaIni" 
                                      class="mb-2"
                                      :date-format-options="{ year: 'numeric' , month: 'numeric', day: 'numeric' }"
                                      placeholder="AAAA-DD-MM"
                                      >
                                    </b-form-datepicker>                          
                                  </div>
                                  <div class="col-4 ml-0 mb-md-5">
                                    <b-form-datepicker  
                                      @change="changeIcon(1)" 
                                      v-model="fechaFin" 
                                      class="mb-2"
                                      :date-format-options="{ year: 'numeric' , month: 'numeric', day: 'numeric' }"
                                      placeholder="AAAA-DD-MM">
                                      </b-form-datepicker>
                                  </div>                        
                                </div>
                                <div class="row">                 
                                  <div class="col-4">
                                    <p class="p1">Motivo del permiso:</p>
                                  </div>
                                  <div class="col-8">                                    
                                    <input type="text" @change="changeIcon(1)" 
                                    v-model="motivoPermiso" 
                                    placeholder="Escribe el motivo..." 
                                    class="form-control">
                                  </div>
                                </div>
                                <div class="row pt-4">
                                  <div class="col-4 mb-md-5">
                                    <p class="p1">Ciudad de la Actividad:</p>
                                  </div>
                                  <div class="col-8 mb-md-5">
                                    <input type="text" @change="changeIcon(1)" 
                                    v-model="ciudadActividad" placeholder="Escribe el destino..." class="form-control">
                                  </div>
                                </div>
                                <div class="row">                 
                                  <div class="col-4">
                                    <p class="p1">Recordatorio de viáticos:</p>
                                  </div>
                                  <div class="col-8 custom-control custom-switch">
                                    <p class="p1">
                                      No
                                      <label class="switch">                                      
                                        <input type="checkbox" v-model="viaticos">
                                        <span class="slider round"></span>
                                      </label>
                                      Si
                                    </p>
                                  </div>                        
                                </div>
                                <div class="row">                                  
                                  <div class="col-12">
                                    <p class="p2">Le recordará al colaborador solicitar sus viáticos cuando consulte su Virtual Partner.</p>
                                  </div>                        
                                </div>
                                <div class="row pt-4">                 
                                  <div class="col-4">
                                    <p class="p1">Solicitud de tiquetes:</p>
                                  </div>
                                  <div class="col-3 custom-control custom-switch">
                                    <p class="p1">
                                      No
                                      <label class="switch">                                      
                                        <input type="checkbox" v-model="ticket">
                                        <span class="slider round"></span>
                                      </label>
                                      Si
                                    </p>
                                  </div>
                                  <div class="col-5">
                                    <p class="p1">
                                      <input type="radio" id="destino" v-model="type" value="Nacional">
                                      Nacional - 
                                      <input type="radio" id="destino" v-model="type" value="Internacional">
                                      Internacional
                                    </p>
                                  </div>                        
                                </div>

                                <div class="row pt-4">                 
                                  <div class="col-4">
                                    <p class="p1">Horario sugeridos:</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Ida</p>
                                  </div>
                                  <div class="col-4">
                                    <p class="p1">Vuelta</p>
                                  </div>
                                </div>
                                <div class="row">    
                                  <div class="col-4">
                                    <p class="mb-md-0"></p>
                                  </div>                        
                                  <div class="col-4 mb-md-5">                                    
                                    <input type="text" @change="changeIcon(1)" 
                                    v-model="horaIda" placeholder="00:00am - 00:00am" class="form-control" id="">
                                  </div>
                                  <div class="col-4 mb-md-5">                                    
                                    <input type="text" @change="changeIcon(1)" 
                                    v-model="horaRegreso" placeholder="00:00pm - 00:0pm" class="form-control" id="">
                                  </div>
                                </div>                                
                              <!--/b-card-text-->                  
                            </b-card-body>
                          </b-collapse>
                        
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-2 variant="info">
                              <img v-bind:src="require('@/assets/images/icons/'+img2)"> 
                              Para quien solicitas el permiso:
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
                                <div class="row" align="center">                 
                                  <div class="col-3">
                                    <p class="p1">Colaboradores</p>
                                  </div>
                                  <div class="col-3">
                                    <p class="p1">ID Sharp</p>
                                  </div>
                                  <div class="col-3">
                                    <p class="p1">Origen</p>
                                  </div>
                                  <div class="col-3">
                                    <p class="p1">Destino</p>
                                  </div>
                                </div>                                                                 
                                <div class="row">                 
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="colaborador[0]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp[0]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="origen[0]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="destino[0]" class="form-control" id="">
                                  </div>
                                </div>
                                <div class="row">                 
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="colaborador[1]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp[1]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="origen[1]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="destino[1]" class="form-control" id="">
                                  </div>
                                </div>
                                <div class="row">                 
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="colaborador[2]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp[2]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="origen[2]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="destino[2]" class="form-control" id="">
                                  </div>
                                </div>
                                <div class="row">                 
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="colaborador[3]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp[3]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="origen[3]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="destino[3]" class="form-control" id="">
                                  </div>
                                </div>
                                <div class="row">                 
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="colaborador[4]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp[4]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="origen[4]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="destino[4]" class="form-control" id="">
                                  </div>
                                </div>
                                <div class="row">                 
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="colaborador[5]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="idSharp[5]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="origen[5]" class="form-control" id="">
                                  </div>
                                  <div class="col-3">
                                    <input type="text" @change="changeIcon(2)" v-model="destino[5]" class="form-control" id="">
                                  </div>
                                </div>
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>                         

                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-4 variant="info">
                              <img v-bind:src="require('@/assets/images/icons/'+img4)"> 
                              Información adicional:
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-4" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>   
                                <div class="row">
                                  <div class="col-12 mb-md-5">
                                    <textarea class="form-control" @change="changeIcon(3)" v-model="infoAdicional" placeholder="Escribe un mensaje adicional para el aprobador..." rows="10"></textarea>
                                  </div>                            
                                </div>                          
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>

                        </b-card>
                        <div class="row">
                          <div class="col-12 pt-5" align="center">
                            <button type="submit" class="button2">
                            <svg width="18" height="15" viewBox="0 0 18 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M15.9984 0H1.9998C0.896912 0 0 0.896912 0 1.9998V6.99932H1.9998V3.99961L8.39918 8.79914C8.57232 8.9288 8.78281 8.99887 8.99912 8.99887C9.21543 8.99887 9.42592 8.9288 9.59906 8.79914L15.9984 3.99961V12.9987H7.99922V14.9985H15.9984C17.1013 14.9985 17.9982 14.1016 17.9982 12.9987V1.9998C17.9982 0.896912 17.1013 0 15.9984 0ZM8.99912 6.74934L2.66574 1.9998H15.3325L8.99912 6.74934Z" fill="white"/>
                            </svg>
                            Enviar solicitud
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
                  <p class="p3"><br>
                    Barranquilla, 20 de Agosto de 2020<br>
                    Sres. <br>
                    Bavaria S.A<br>
                    <b class="p1">{{bp}}</b>
                    <br><br>
                    Ref: Permisos Sindicales Cordial<br><br>
                    Cordial Saludo<br>
                    Jorge Armando Mejía Cervera, presidente del Sindicato nacional de 
                    industria de trabajadores de las ramas agroalimentaria, bebidas, 
                    alimentos, afines y similares de Colombia, “SINALTRAEMSICOL” me 
                    dirijo a ustedes para informarles que el día <b class="p1">{{fechaIni}}</b> con motivo de 
                    <b class="p1">{{motivoPermiso}}</b> haremos uso de nuestros permisos sindicales 
                    para los siguientes socios:<br><br>
                    <b class="p1">
                      <li v-for="item in colaborador" :key="item">
                        {{ item }}
                      </li>
                    </b>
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
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "HomeRequest",
  components: {
    MainBarMenu,
    //HeadingUser,    
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      bp: '',
      fechaIni: '',
      fechaFin: '',
      motivoPermiso: '',
      ciudadActividad: '',
      colaborador: [],
      idSharp: [],
      origen: [],
      destino: [],
      horaIda: '',
      horaRegreso: '',
      ticket: '',
      type: '',
      viaticos: '',
      infoAdicional: '',
      img1: 'circle-clock.svg',
      img2: 'circle-clock.svg',
      img3: 'circle-clock.svg',
      img4: 'circle-clock.svg'
    };
  },
  beforeMount() {
    this.actGetBP();
  }, 
  computed: {    
    ...mapState("modCore", ["user"]),
    ...mapState("modRequest",["bps"]), //Inicializa los Business Partners
  },
  methods:{
    ...mapActions("modRequest", [
      "actSaveRequest",
      "actGetBP",
    ]),

    async SendRequest() {
      let data = null;
      let information = [];
      this.error.flag = false;
      this.error.class = "";

      for(let i=0; i<this.colaborador.length; i++){
        information.push({
          "sharp_id" : this.idSharp[i],
          "startDate": this.fechaIni,
          "endDate": this.fechaFin,            
          "ticket" : this.ticket,
          "type" : this.type,
          "origin" : this.origen[i],
          "destination" : this.destino[i],
          "departureTime" : this.horaIda,
          "returnTime" : this.horaRegreso,
          "viaticReminder" : this.viaticos
        })
      }
      data = {'businessPartner_id': this.bp, 
              'startDate': this.fechaIni,
              'endDate': this.fechaFin,
              'reason': this.motivoPermiso,
              'additionalInfo': this.infoAdicional,
              'information': information
            };
      //alert(JSON.stringify(data));
      
      let response = await this.actSaveRequest(data);
      if (response != true) {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "Los datos ingresados no son correctos";
      }
    },

    changeIcon(key){
        //alert(this.horaIda);
        switch(key){
          case 1: if(this.bp && this.fechaIni && this.fechaFin && this.motivoPermiso && this.ciudadActividad && this.horaIda && this.horaRegreso){
                    this.img1 = 'circle-check.svg';                      
                  }
                  else{
                    this.img1 = 'circle-clock.svg';
                  }
                  break;
          case 2: if(this.colaborador.length>0){
                    this.img2 = 'circle-check.svg';
                  }
                  else{
                    this.img2 = 'circle-clock.svg';
                  }
                  break;
          case 3: if(this.infoAdicional){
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
@import url('https://fonts.googleapis.com/css2?family=Open+Sans&display=swap');
.page-request {
  .title-3 {
        font-size: 24px;
        font-weight: bold;
        color: #1C3A4E;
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
        background: #8d9092;
        color: #ffffff;
        border-color: #8d9092;
        font-family: "Poppins";
        border-radius: 100px;
        height: 42px;
        width: 220px;
        font-size: 14px;
        text-align: center !important;  
        padding-left: 2%;
        padding-right: 2%;
        &:hover {
          background: darken(#7a7c7e, 5);
        }
      }
    }
  }
  .p1 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
    line-height: 16px;
    color: #454545;
  }
  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 10px;
    line-height: 15px;
    color: #979494;
    text-align: left !important;  
  } 
  .p3 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
    line-height: 16px;
    color: #999797;
  } 
  .collapsed > .when-opened,
      :not(.collapsed) > .when-closed {
          display: none;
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
    //clear: right;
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
}
</style>