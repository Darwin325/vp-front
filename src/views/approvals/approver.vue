<template>
  <div id="page-homeapproval" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <!--HeadingUser /-->      
      <div class="page-approval py-0 mt-0 mb-0">
        <div class="container">
          <p class="title-1 mb-0">SOLICITUD PERMISO SINDICAL - {{this.$route.params.id}}</p>
          <div class="row">
            <div class="col-12 col-md-6 col-lg-6 col-xl-6">
              <div class="cont-approval-text d-flex flex-column justify-content-around mt-0 mt-md-0">          
                <!-- .cont-title -->
                <form
                  action=""
                  class="form-approval mt-0 mb-5 mb-md-5 d-flex flex-column flex-md-row align-items-center"          >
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
                                <div v-if="statusRequest === 'approved'">
                                  <b-alert show variant="danger">
                                    **Esta solicitud ya fue aprobada y no puede modificarse**
                                  </b-alert>
                                </div>
                                <div v-if="statusRequest != 'approved'">
                                  <p class="p2">Marca los colaboradores a quien apruebas el permiso, selecciona día por día.</p>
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
                                        <!--p class="p1">
                                          <input type="checkbox" v-model="checkAll" class="mycheck">
                                          Seleccionar todos
                                        </p--><!-- @change="personSel(item.id)"  -->
                                        <div v-for="worker in this.employees" v-bind:key="worker.core_employee.sharp_id">                                      
                                          <p class="p1">
                                            <input type="checkbox"                                         
                                            v-model="selectedPersons" 
                                            :value="worker.core_employee.sharp_id" 
                                            class="mycheck" 
                                            number
                                            v-on:change="handlePerson(worker.core_employee.sharp_id)"
                                            >
                                            {{ worker.core_employee.name }}
                                          </p>
                                        </div>
                                        <!--p class="mb-0">Estructura:</p>
                                          <pre class="small">{{ date }}</pre>
                                          <pre class="small">{{ selectedPersons }}</pre>
                                          <pre class="small">{{ approvals }}</pre-->
                                      </td>
                                      <td>
                                        <vc-date-picker
                                          v-model='date'                                      
                                          is-inline                                      
                                          :available-dates='datesOpen[0]'
                                          @dayclick="handleClick"
                                          :attributes='attrs'
                                        ><!--:attributes='attrs'  @dayclick="handleClick" mode='multiple' -->
                                        </vc-date-picker>                                    
                                      </td>
                                    </tr>
                                    <tr>
                                      <td colspan="2" align="right">
                                        <!--button type="button" class="button2" v-on:click="handleClick" :disabled="isDisabled">                                    
                                          Siguiente
                                        </button-->
                                      </td>
                                    </tr>
                                  </table>
                                </div>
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
                            <div class="col-6 pt-0" align="center">
                            <router-link to="/solicitudes">  
                              <button class="button2">
                                  <img class="img1" src="@/assets/images/icons/exitWhite.svg">
                                Volver
                              </button>
                            </router-link>
                          </div>
                            <div v-show="statusRequest != 'approved'" class="col-6 pt-0" align="center">                            
                              <button type="button" class="button2" v-on:click="approvalDates">                              
                                Guardar fechas
                              </button>                            
                            </div>
                          </div>
                      <!--/div-->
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
              <TemplateLetterApprover 
                :key="keyComponent"
                :id = "this.$route.params.id"
                :approvals = "this.approvals"
                :employees = "this.employees"
              />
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
import TemplateLetterApprover from "./TemplateLetterApprover.vue";
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "Approval",
  components: {
    MainBarMenu,
    TemplateLetterApprover,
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
      statusRequest: '',
      img1: 'circle-clock.svg',
      img2: 'circle-clock.svg',
      isDisabled: false,
      employees: [],
      comments: [],
      comentario: '',
      contPos: 0,
      keyComponent: 0,
      approvals: [],
      selectedPersons: [],
      datesRequested: [],//[new Date(2020, 9, 19),new Date(2020, 9, 20),new Date(2020, 9, 21),new Date(2020, 9, 22),new Date(2020, 9, 23)],
      dates: [],
      date: '',
      msjModal: '',
      flagPath: 0,
      attrs: [
        {
          highlight: '',          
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
                this.date = new Date(this.request.data.license.startDate.replace(/-/g, ',')); // Fecha inicial para aprobar
                this.datesOpen[0].start = this.request.data.license.startDate.replace(/-/g, ','); // Fecha inicial del permiso
                this.datesOpen[0].end = this.request.data.license.endDate.replace(/-/g, ','); // Fecha final del permiso

                // Calcula las fechas dentro del rango seleccionado en la solicitud de permiso sindical
                let dates = []
                let startDate = new Date(this.request.data.license.startDate.replace(/-/g, ','));
                let endDate = new Date(this.request.data.license.endDate.replace(/-/g, ','));
                const theDate = new Date(startDate)
                while (theDate <= endDate) {
                  dates = [...dates, new Date(theDate)]
                  theDate.setDate(theDate.getDate() + 1)
                }

                // Crea array para identificar quien es aprobado o no
                /*dates.forEach(dates => {
                  this.request.data.license.license_employees.forEach(colaboradores => {
                    this.approvals.push({
                      "sharp_id": colaboradores.sharp_id,
                      "date": this.formatDate(dates),
                      "status": "approved"
                    })
                  });
                });*/

                this.request.data.license.license_employees.forEach(colaboradores => {
                    colaboradores.days.forEach(day =>{
                        this.approvals.push({
                        "sharp_id": colaboradores.sharp_id,
                        "date": day.day,
                        "status": (day.status != 'approved') ? 'rejected' : day.status
                      })
                      if(day.status == 'approved'){ // check personas aprobadas
                        this.selectedPersons.push(colaboradores.sharp_id);
                      }
                    })                    
                  });
                  //this.handlePerson();

                //Inicializa arrays
                this.employees=this.request.data.license.license_employees;
                this.comments=this.request.data.license.lic_comments;
                this.statusRequest=this.request.data.license.status;
                //this.keyComponent += 1;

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
    
  },
  methods:{
    ...mapActions("modApproval", [      
      "actSaveApproval",      
    ]),
    ...mapActions("modRequest", [
      "actGetRequest",
      "actSaveComments"
    ]),

    handlePerson(){
      for(let i=0; i<this.approvals.length; i++){
        if(this.approvals[i].date == this.formatDate(this.date)){
          this.approvals[i].status = 'rejected'; // Por defecto desaprueba todos
          for(let j=0; j<this.selectedPersons.length; j++){
            if(this.approvals[i].sharp_id == this.selectedPersons[j]){              
              this.approvals[i].status = 'approved';
            }
          }
        }
      }
      this.keyComponent += 1;
    },

    handleClick: function (day) {
      //alert(JSON.stringify(day));
      //alert(JSON.stringify(day.id));
      this.selectedPersons = [];
      for(let i=0; i<this.approvals.length; i++){
        if(this.approvals[i].date == day.id){          
          if(this.approvals[i].status == 'approved'){
            this.selectedPersons.push(this.approvals[i].sharp_id); // Selecciona los colaboradores aprobados por fecha
          }
          //Colorea en verde el dia seleccionado
          /*alert(JSON.stringify(day.id));
          this.attrs.push({
                            highlight: 'green',
                            dates: this.formatDate(day.id)
                          });*/
        }
      }      
    },

    approvalDates (){
      let data = [];

      data[0] = this.$route.params.id;
      data[1] = this.approvals;

      //Envia informacion al servicio
      this.actSaveApproval(data).then(() =>{
                  this.keyComponent += 1;
                  this.showModal("Las fechas quedaron actualizadas en el sistema, por favor revisar la carta",0);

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
                        this.comments= this.request.data.license.lic_comments;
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
        this.showModal("Debe ingresar un comentario",0);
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
