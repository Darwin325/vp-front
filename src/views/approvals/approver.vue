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
                    <div v-if="loading" id="loader"></div>
                    <div v-if="loadingApproval" id="loader"></div>
                      <div v-else role="tablist">                          
                        <b-card no-body class="mb-1" style="width: 530px !important;">
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-1 variant="info">                              
                               1. Aprobación de permiso por días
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
                              <p class="p2">Marca los colaboradores a quien apruebas el permiso, selecciona siguiente.</p>
                              <table border="0" align="center">
                                <tr>
                                  <td align="center" width="200">
                                    <p class="p3"><b>Colaboradores</b></p>
                                  </td>
                                  <td  align="center">
                                    <p class="p3"><b>Calendario</b></p>
                                  </td>
                                </tr>
                                <tr>
                                  <td valign="top">
                                    <p class="p1">
                                      <input type="checkbox" v-model="checkAll" class="mycheck">
                                      Seleccionar todos
                                    </p><!-- @change="personSel(item.id)"  -->
                                    <div v-for="worker in this.employees" v-bind:key="worker.core_employee.sharp_id">                                      
                                      <p class="p1">
                                        <input type="checkbox"                                         
                                        v-model="selectedPersons" 
                                        :value="worker.core_employee.sharp_id" 
                                        class="mycheck" 
                                        number
                                        >
                                        {{ worker.core_employee.name }}
                                      </p>
                                    </div>
                                    <!--p class="mb-0">Estructura:</p>
                                      <pre class="small">{{ dates }}</pre>
                                      <pre class="small">{{ selectedPersons }}</pre-->
                                  </td>
                                  <td>
                                    <vc-date-picker
                                      v-model='dates'
                                      mode='multiple'
                                      is-inline                                      
                                      :available-dates='datesOpen[0]'
                                      :attributes='attrs'
                                    ><!--  @dayclick="handleClick" -->
                                    </vc-date-picker>
                                  </td>
                                </tr>
                                <tr>
                                  <td colspan="2" align="right">
                                    <button type="button" class="button2" v-on:click="handleClick" :disabled="isDisabled">                                    
                                      Siguiente
                                    </button>
                                  </td>
                                </tr>
                              </table>
                            </b-card-body>
                          </b-collapse>
                        
                          <b-card-header header-tag="header" class="p-1" role="tab">
                            <b-button class="button1" block v-b-toggle.accordion-2 variant="info">                              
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
                                    <textarea class="form-control"
                                      v-model="comentario"
                                      placeholder="Ingresar comentario..."               
                                      ref="input"
                                      rows="5">
                                    </textarea>
                                  </div>
                                </div>
                                <div class="row" align="right">
                                  <div class="col-12 mb-md-5">                                    
                                    <button 
                                        type="button"
                                        class="button3 default"
                                        v-on:click="updateComment()">
                                      Añadir comentario
                                    </button>
                                  </div>
                                </div>
                                <div class="content scrollable">
                                  <div 
                                    v-for="comment in this.comments.slice().reverse()" 
                                    :key="comment.id">
                                    <div class="row">                                      
                                      <div class="col-9 mb-md-0">
                                        <p class="td5"><b>{{comment.core_employee.name}}</b>-({{comment.core_employee.core_role.name}})</p>
                                      </div>
                                      <div class="col-3 mb-md-0" align="right">
                                        <p class="p1">{{comment.created_at.substring(0,10)}}</p>
                                      </div>
                                    </div>
                                    <div class="row">
                                      <div class="col-12 mb-md-0"  align="left">
                                        <p class="td5">{{comment.text}}</p>
                                        <img src="@/assets/images/icons/bar.svg">
                                      </div>
                                    </div>                                    
                                  </div>                                  
                                </div>
                              </b-card-text>                  
                            </b-card-body>
                          </b-collapse>                          
                        </b-card>
                        <div class="row">
                          <div class="col-12 pt-5" align="center">
                            <small v-show="error.flag" class="alert-danger">
                              <b align="center">{{ error.message }}</b>
                            </small>
                            <small v-show="success.flag" class="alert-heading">                            
                              <b-alert show variant="success">
                                <strong>{{ success.message }}</strong>
                              </b-alert>
                            </small>
                          </div>
                        </div>
                        <div class="row">
                          <div class="col-12 pt-5" align="center">
                            <router-link to="/solicitudes">
                              <button class="button2">                              
                               Volver
                              </button>
                            </router-link>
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
                        <p class="p1"><br>
                        /Lugar, Fecha/ <br>
                        Señores /Sindicato/ <br>
                        Sr. /Solicitante/<br> 
                        Asunto: Respuesta a solicitud permiso sindical de /Fecha de solicitud/ <br><br>
                        En atención a su solicitud de permisos sindicales /ID Solicitud/, la Empresa 
                        respetuosa de los derechos de Asociación y Libertad Sindical, soportados bajo 
                        la legislación vigente y la Jurisprudencia de la Corte Constitucional, y 
                        entendiendo que la Organización Sindical ha evaluado la solicitud de los permisos 
                        bajo los principios de necesidad, proporcionalidad y razonabilidad, para el 
                        ejercicio de su actividad sindical, se han aprobado tal y como se indica a continuación:<br><br>
                        
                        <table border="1" width="100%">
                          <tr align="center">
                            <td>ID HCM</td><td>ID Sharp</td><td>Cédula</td><td>Colaborador</td><td>Días de permiso</td><td>Permiso</td>
                          </tr>
                          <tr align="center">
                            <td>23456789</td><td>23456789</td><td>2345678923</td><td>Jorge Armando Mejía</td><td>25 de Agosto</td><td>Aprobado</td>
                          </tr>
                        </table>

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
      img1: 'circle-clock.svg',
      img2: 'circle-clock.svg',
      isDisabled: false,
      employees: [],
      comments: [],
      comentario: '',
      contPos: 0,
      approvals: [],
      selectedPersons: [],
      datesRequested: [],//[new Date(2020, 9, 19),new Date(2020, 9, 20),new Date(2020, 9, 21),new Date(2020, 9, 22),new Date(2020, 9, 23)],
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
    };
  },  
  beforeMount() { 
    this.actGetRequest(this.$route.params.id).then(() =>{
                   this.dates.push(this.request.data.startDate.replace(/-/g, ',')); // Fecha inicial para aprobar
                    this.datesOpen[0].start = this.request.data.startDate.replace(/-/g, ','); // Fecha inicial del permiso
                    this.datesOpen[0].end = this.request.data.endDate.replace(/-/g, ','); // Fecha final del permiso

                    // Calcula las fechas dentro del rango seleccionado en la solicitud de permiso sindical
                    let dates = []
                    let startDate = new Date(this.request.data.startDate.replace(/-/g, ','));
                    let endDate = new Date(this.request.data.endDate.replace(/-/g, ','));
                    const theDate = new Date(startDate)
                    while (theDate <= endDate) {
                      dates = [...dates, new Date(theDate)]
                      theDate.setDate(theDate.getDate() + 1)
                    }

                    // Asigna las fechas del rango a attrs para colorear de color naranja
                    this.attrs[0].dates = dates;
                    this.datesRequested = dates;

                    //Inicializa arrays
                    this.employees=this.request.data.license_employees;
                    this.comments=this.request.data.lic_comments;
                }).catch((response) => {
                  this.error.flag = true;
                  this.error.class = "is-invalid";
                  this.error.message = "No se pudo conectar al servicio: "+response;
                });
  },
  computed: {
    ...mapState("modCore", ["user"]),
    ...mapState("modRequest", ["request","loading"]),
    ...mapState("modApproval", ["loadingApproval"]),
    
    checkAll: {
      get: function (){
        //alert("entro get")
        return this.employees ? this.selectedPersons.length == this.employees.length :false;
      },
      set: function (value){
        //alert("entro set")
        var checked = [];
        if (value) {
            this.employees.forEach(function (user) {
                checked.push(user.sharp_id);
            });
        }
        this.selectedPersons = checked;
      }
    }
    /*mostrar: function () {
      alert(JSON.stringify(this.approvals));
    },*/
  },
  methods:{
    ...mapActions("modApproval", [      
      "actSaveApproval",      
    ]),
    ...mapActions("modRequest", [
      "actGetRequest",
      "actSaveComments"
    ]),

    handleClick: function () {
      let data = []; // para enviar parametros a axios
      this.contPos +=1; // Contador global para recorrer las fechas solicitadas

      for(let i=0; i < this.request.data.license_employees.length; i++){
        if(this.selectedPersons.length > 0){ // Condiciona que al menos este seleccionado 1 o mas personas.
          let validator = false;
          for(let j=0; j < this.selectedPersons.length; j++){
            if(this.request.data.license_employees[i].sharp_id == this.selectedPersons[j]){
              this.approvals.push({
                "sharp_id": this.request.data.license_employees[i].sharp_id,
                "date": this.formatDate(this.dates),
                "status": "approved"
              });
              validator = true;
            }
          }
          if(validator == false){
              this.approvals.push({
                "sharp_id": this.request.data.license_employees[i].sharp_id,
                "date": this.formatDate(this.dates),
                "status": "rejected"
              });
          }
        }
        else{ // Sino, no aprueba ese dia para ninguna persona.
          this.approvals.push({
                "sharp_id": this.request.data.license_employees[i].sharp_id,
                "date": this.formatDate(this.dates),
                "status": "rejected"
              });
        }
      }
      //alert(JSON.stringify(this.approvals));
      data[0] = this.$route.params.id;
      data[1] = this.approvals;      

      //Envia informacion al servicio
      this.actSaveApproval(data).then(() =>{
                  
                    this.datesOpen[0].start = this.datesRequested[this.contPos]; // habilita la nueva fecha
                    this.datesOpen[0].end = this.datesRequested[this.contPos]; // fin
                    this.selectedPersons = []; // limpia array de usuarios
                    this.dates = []; // limpia array de fecha seleccionada
                    //alert(this.datesRequested[this.contPos]);

                    if(this.contPos <= this.datesRequested.length){ // Controla que solo trabajen en el rango de fechas
                      this.dates.push(this.datesRequested[this.contPos]); // crea la nueva fecha
                      // Se asigna como nuevo para poder refrescar VUE
                      this.attrs.push({
                        highlight: 'green',
                        dates: this.formatDate(this.datesRequested[this.contPos-1])
                      });
                    }
                    else{
                      this.isDisabled = true;
                    }
                    this.approvals = []; // Limpia el arreglo para iniciar con la nueva fecha

                }).catch((response) => {
                  this.error.flag = true;
                  this.error.class = "is-invalid";
                  this.error.message = "No se pudo conectar al servicio: "+response;
                });
    },

    updateComment(){
      if(this.comentario){
        let data = "";
        data = {
          'license_id': this.$route.params.id,
          'core_employee_id': this.user.id,
          'text': this.comentario
        };
        //alert(JSON.stringify(data));

        this.actSaveComments(data).then(() =>{
                    this.success.flag = true;
                    this.success.class = "is-valid";
                    this.success.message = "El comentario quedó guardado";                  
                    
                    this.actGetRequest(this.$route.params.id).then(() =>{
                        this.comments= this.request.data.lic_comments;
                      }).catch(() => {
                        this.error.flag = true;
                        this.error.class = "is-invalid";
                        this.error.message = "No se pudo conectar al servicio";
                      });
                    this.comentario = "";

                  }).catch(() => {
                    this.error.flag = true;
                    this.error.class = "is-invalid";
                    this.error.message = "Ocurrio un error al guardar por favor actualizar la pagina.";
                  });
      }
      else{
        alert("Debe ingresar un comentario")
      }
    },
    formatDate(date) {
      var d = new Date(date),
      month = '' + (d.getMonth() + 1),
      day = '' + d.getDate(),
      year = d.getFullYear();

      if (month.length < 2) 
        month = '0' + month;
      if (day.length < 2) 
        day = '0' + day;
      return [year, month, day].join('-');
    }
  },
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
      .button3 {
        border: none;
        background-color: inherit;
        padding: 5px 10px;
        font-size: 11px;
        cursor: pointer;
        display: inline-block;
        text-decoration: underline;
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
  /* Center the loader */
  #loader {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 150px;
    height: 150px;
    margin: -75px 0 0 -75px;
    border: 16px solid #f3f3f3;
    border-radius: 50%;
    border-top: 16px solid #3498db;
    width: 120px;
    height: 120px;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }

  @-webkit-keyframes spin {
    0% { -webkit-transform: rotate(0deg); }
    100% { -webkit-transform: rotate(360deg); }
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  /* Add animation to "page content" */
  .animate-bottom {
    position: relative;
    -webkit-animation-name: animatebottom;
    -webkit-animation-duration: 1s;
    animation-name: animatebottom;
    animation-duration: 1s
  }

  @-webkit-keyframes animatebottom {
    from { bottom:-100px; opacity:0 } 
    to { bottom:0px; opacity:1 }
  }

  @keyframes animatebottom { 
    from{ bottom:-100px; opacity:0 } 
    to{ bottom:0; opacity:1 }
  }

  #myDiv {
    display: none;
    text-align: center;
  }
}
</style>
