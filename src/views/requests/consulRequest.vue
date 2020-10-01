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
                  action=""
                  class="form-approval mt-5 mb-5 mb-md-5 d-flex flex-column flex-md-row align-items-center"          >
                  
                      <div role="tablist">                          
                        <b-card no-body class="mb-1" style="width: 530px !important;">
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-1 variant="info">                              
                                Datos de aprobación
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
                              <table border="0">
                                <tr>
                                  <td align="left" width="200px">
                                    <p class="p3"><b>Colaboradores</b></p>
                                  </td>
                                  <td align="center" width="150px">
                                    <p class="p3">
                                      <b>Aprobado</b>
                                      <img class="centerImg1" src="@/assets/images/icons/circle-check.svg">
                                    </p>
                                  </td>
                                  <td  align="center" width="150px">
                                    <p class="p3">
                                      <b>Rechazado</b>
                                      <img class="centerImg1" src="@/assets/images/icons/deny.svg">
                                    </p>
                                  </td>
                                </tr>
                                <tr>
                                  <td valign="top" border="1">
                                    <div v-for="item in filas" v-bind:key="item.id">
                                      <p class="p1">
                                        {{ item.Colaboradores }}
                                      </p>
                                    </div>
                                  </td>
                                  <td border="1">

                                  </td>
                                  <td border="1">

                                  </td>
                                </tr>                                
                              </table>
                            </b-card-body>
                          </b-collapse>
                        
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-2 variant="info">                              
                              Tiquetes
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
                                <div v-if="addTks == false">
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
                                          <input type="radio" id="destino" 
                                            v-model="type" value="Nacional" />
                                          Nacional - 
                                          <input type="radio" id="destino" 
                                            v-model="type" value="Internacional" />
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
                                        <input type="text"  
                                        v-model="horaIda" placeholder="00:00am - 00:00am" class="form-control" id="">
                                      </div>
                                      <div class="col-4 mb-md-5">                                    
                                        <input type="text" 
                                        v-model="horaRegreso" placeholder="00:00pm - 00:0pm" class="form-control" id="">
                                      </div>
                                    </div>
                                    <div class="row">
                                      <div class="col-12">
                                        <p class="mb-md-0" align="center">
                                          <a href="#" @click="addTks = true">+ Añadir solicitud de tiquetes</a>
                                        </p>
                                      </div> 
                                    </div>
                                  </div>
                                  <div v-if="addTks == true">
                                    <div class="row">
                                      <div class="col-12">
                                        <table border="1" bordercolor="#DDDDDD">
                                          <tr>
                                            <td align="left" valign="middle" width="200px">
                                              <p class="p3"><b>Colaboradores</b></p>
                                            </td>
                                            <td align="center" width="100px">
                                              <p class="p3">
                                                <b>Origen</b>                                            
                                              </p>
                                            </td>
                                            <td align="center" valign="middle" width="100px">
                                              <p class="p3">
                                                <b>Tiquetes</b>                                            
                                              </p>
                                            </td>
                                            <td align="center" valign="middle" width="100px">
                                              <p class="p3">
                                                <b>Acciones</b>                                            
                                              </p>
                                            </td>
                                          </tr>                                        
                                          <tr v-for="item in filas" v-bind:key="item.id">                                        
                                            <td width="200px">
                                              <p class="p1">
                                                {{ item.Colaboradores }}
                                              </p>
                                            </td>
                                            <td width="100px">
                                              Bogota
                                            </td>
                                            <td width="100px" align="center">
                                              <label class="switch">                                      
                                                <input type="checkbox" v-model="tks">
                                                <span class="slider round"></span>
                                              </label>
                                            </td>
                                            <td width="100px" align="center">
                                              Descargar
                                            </td>
                                          </tr>                                                                  
                                        </table>
                                        <div class="row">
                                          <div class="col-12">
                                            <p class="mb-md-0" align="center">
                                              <a href="#" @click="addTks = false"> - Cancelar</a>
                                            </p>
                                          </div> 
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>

                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-3 variant="info">                              
                              Comentarios
                              <span class="when-opened">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-up.svg">
                              </span>
                              <span class="when-closed">                            
                                <img class="centerImg1" src="@/assets/images/icons/chevron-down.svg">
                              </span>
                            </b-button>
                          </b-card-header>
                          <b-collapse id="accordion-3" accordion="my-accordion" role="tabpanel">
                            <b-card-body>
                              <b-card-text>    
                                <div class="row">                 
                                  <div class="col-12 mb-md-5">
                                    <textarea class="form-control" placeholder="Ingresar comentario..." rows="5"></textarea>
                                  </div>
                                </div>
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>                          
                        </b-card>
                        <div class="row">
                          <div class="col-12 pt-5" align="center">
                            <button type="button" class="button2" v-on:click="mostrar">                            
                            <img class="img1" src="@/assets/images/icons/saveWhite.svg">
                            Enviar aprobación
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
                  <b-tabs content-class="mt-3">
                    <b-tab title="Solicitud" active>
                      <div class="row">
                        <div class="col-12">
                          <img align="center" width="520" height="100" src="@/assets/images/requests/letterHeader.png" alt="">
                        </div>
                      </div>
                      <p class="p1"><br>
                        Barranquilla, 20 de Agosto de 2020<br>
                        Sres. <br>
                        Bavaria S.A<br>
                        <b></b>
                        <br>
                        Ref: Permisos Sindicales Cordial<br>
                        Cordial Saludo<br>
                        Jorge Armando Mejía Cervera, presidente del Sindicato nacional de 
                        industria de trabajadores de las ramas agroalimentaria, bebidas, 
                        alimentos, afines y similares de Colombia, “SINALTRAEMSICOL” me 
                        dirijo a ustedes para informarles que el día <b></b> con motivo de 
                        <b></b> haremos uso de nuestros permisos sindicales 
                        para los siguientes socios:<br>
                        <br><br>
                        De acuerdo al artículo 57 del código laboral, artículo 38 y 39 de 
                        la constitución política de Colombia, artículos 353, 354, 405, 467, 
                        468, 475 del CST y el convenio 87 y 98 de la OIT.<br>
                        Agradezco la atención prestada y quedo atento a su pronta respuesta.<br>
                        Cordialmente.
                      </p>
                      <div class="row">
                        <div class="col-12">
                          <img align="center" width="520" height="100" src="@/assets/images/requests/footter.png" alt="">
                        </div>
                      </div>
                    </b-tab>
                    <b-tab title="Aprobación" active>
                      <div class="row">
                        <div class="col-12">
                          <img align="center" width="520" height="100" src="@/assets/images/requests/letterHeader2.png" alt="">
                        </div>
                        <p class="p1">
                          PENDIENTE
                      </p>
                      </div>
                    </b-tab>
                  </b-tabs>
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

export default {
  name: "HomeApproval",
  components: {
    MainBarMenu,    
  },
  data() {
    return {      
      img1: 'circle-clock.svg',
      img2: 'circle-clock.svg',
      contPos: 0,
      addTks : false,
      approvals: [],
      selectedPersons: [],
      datesRequested: [new Date(2020, 8, 28),new Date(2020, 8, 29),new Date(2020, 8, 30),new Date(2020, 9, 1)],
      dates: [],
      attrs: [
        {
          highlight: 'orange',          
          //dates: [new Date(2020, 8, 28),new Date(2020, 8, 29),new Date(2020, 8, 30),new Date(2020, 9, 1)]
          dates: []
        },        
      ],

      datesOpen: [
        { 
          start: null, 
          end: null 
        }
      ],
      
      campos: [ 
        { key: 'Colaboradores', class: 'text-left'  }        
        
      ],      
      filas: [
        { id: 1, Colaboradores: 'Jorge Armando Mejia'},
        { id: 2, Colaboradores: 'Diego Camilo Franco'},
        { id: 3, Colaboradores: 'Johann Susa'},
        { id: 4, Colaboradores: 'Carlos Martinez'}
      ],      
    };
  },

  mounted: function() {
    this.dates.push(this.datesRequested[0]); 
    this.attrs[0].dates = this.datesRequested;
    this.datesOpen[0].start = this.datesRequested[0];
    this.datesOpen[0].end = this.datesRequested[0];    
  },

  methods:{
    mostrar: function () {
      alert(JSON.stringify(this.approvals));
    },

    handleClick: function () {
      this.contPos +=1; // Contador global para recorrer las fechas solicitadas
      let vaciar = []; // comodin para vaciar arrays

      for(let i=0; i < this.selectedPersons.length; i++){      
        this.approvals.push({
          "IdSol":"PS0001",
          "idPerson":this.selectedPersons[i],
          "date":this.dates
        });
      }

      /*this.attrs[0].dates = vaciar; // limpia las fechas rojas

      for(let i=this.contPos+1; i<=this.datesRequested.length; i++ ){
        this.attrs[0].dates.push(this.datesRequested[i])
      }*/

      this.datesOpen[0].start = this.datesRequested[this.contPos]; // habilita la nueva fecha
      this.datesOpen[0].end = this.datesRequested[this.contPos]; // fin
      this.selectedPersons = vaciar; // limpia array de usuarios      
      this.dates = vaciar; // limpia array de fecha seleccionada
      //alert(this.datesRequested[this.contPos]);
      this.dates.push(this.datesRequested[this.contPos]); // crea la nueva fecha
      
      // Se asigna como nuevo para poder refrescar VUE
      this.attrs.push({
        highlight: 'green',
        dates: this.datesRequested[this.contPos-1]
      });

      //alert(JSON.stringify(this.attrs));
    },
  },
  computed: {
    checkAll: {
      get: function () {
        return this.filas ? this.selectedPersons.length == this.filas.length : false;
      },
      set: function (value) {        
        var checked = [];
        if (value) {
            this.filas.forEach(function (user) {
                checked.push(user.id);
            });
        }
        this.selectedPersons = checked;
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
      .p1 {
        font-family: "Open Sans";
        font-style: normal;        
        font-size: 11px;
        line-height: 22px;
        color: #888888;
        display: block;
        padding-left: 15px;
        text-indent: -15px;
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
        color: #1C3A4E;        
        height: 32px;
        font-size: 16px;
        font-family: "Open Sans";
        font-style: normal;
        font-weight: normal;        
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
  .tabla1{  
    border-radius: 5px;
    border: 3px solid #1C3A4E;
    border-color: #1C3A4E;  
    -moz-border-radius: 6px;
    border-collapse: separate;
    border-spacing: 0px;
    width: 530px
  }
  .mycheck 
  { 
    vertical-align: middle;
    position: relative;
    bottom: 1px;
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
