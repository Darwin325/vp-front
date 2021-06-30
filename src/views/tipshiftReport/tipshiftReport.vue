<template>
  <div id="page-request" class="d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">

      <HeadingUser />
      <div class="page-request py-3">
        <div>          
          <b-modal 
            ref="my-modal-availability" 
            hide-footer 
            centered 
            title="Atención al mensaje:"
            no-close-on-backdrop
            @hidden="hideModalAvailability">            
            <div v-if="dayBusiness == false" class="d-block text-center">
              <h3><b>El día de hoy no te puedo ayudar creando una solicitud, por favor inténtalo el próximo día hábil.</b></h3>              
            </div>
            <b-button class="mt-3" variant="outline-danger"
              block
              @click="hideModalAvailability">
                Aceptar
            </b-button>
          </b-modal>

          <b-modal
            ref="my-modal-society"
            hide-footer
            centered
            title="Atención al mensaje:"
            no-close-on-backdrop
            @hidden="hideModalSociety">
            <div class="d-block text-center">
              <h3><b>No se puede crear mas solicitudes, ya superó el maximo permitido de la negociación para esta Sociedad.</b></h3>
              <i>Por favor contacte al administrador de Virtual Partner</i>
            </div>
            <b-button class="mt-3" variant="outline-danger"
              block 
              @click="hideModalSociety">
                Aceptar
            </b-button>
          </b-modal>
        </div>
        <div class="container">
          <p class="title-4 mb-4 ml-4"><b>Tienes pendiente por hacer tu reporte de turnos</b></p>
          <div class="row">
            <div class="col-md-8">
              <div class="table-responsive">
                <table class="table table-hover">
                <thead class="table-light">
                  <tr>
                    <th scope="col"></th>
                    <th scope="col">Nombres y apellidos</th>
                    <th scope="col">Cargo</th>
                  </tr>
                </thead>
                  <tbody>
                    <tr for="check1">
                      <td class="text-center">
                        <input class="form-check-input" type="checkbox" value="" id="check1">
                      </td>
                      <td>Laura Castellanos</td>
                      <td>Mesera</td>
                    </tr>
                    <tr for="check2">
                      <td class="text-center">
                        <input class="form-check-input" type="checkbox" value="" id="check2">
                      </td>
                      <td>Luis Díaz Ortíz</td>
                      <td>Barman</td>
                    </tr>
                    <tr for="check3">
                      <td class="text-center">
                        <input class="form-check-input" type="checkbox" value="" id="check3">
                      </td>
                      <td>Luz Estela Lopéz</td>
                      <td>Mesera</td>
                    </tr>
                    <tr for="check3">
                      <td class="text-center">
                        <input class="form-check-input" type="checkbox" value="" id="check3">
                      </td>
                      <td>Viviana Torres Cardenas</td>
                      <td>Mesera</td>
                    </tr>
                    <tr for="check3">
                      <td class="text-center">
                        <input class="form-check-input" type="checkbox" value="" id="check3">
                      </td>
                      <td>Juan David Martines</td>
                      <td>Barman</td>
                    </tr>
                    <tr for="check3">
                      <td class="text-center">
                        <input class="form-check-input" type="checkbox" value="" id="check3">
                      </td>
                      <td>Cristian Leon</td>
                      <td>Mesero</td>
                    </tr>
                    <tr for="check3">
                      <td class="text-center">
                        <input class="form-check-input" type="checkbox" value="" id="check3">
                      </td>
                      <td>Junior Alejandro Torres</td>
                      <td>Barman</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div class="card">
                <div class="row">
                  <div class="col-md-9 mb-3 mt-3">
                    <b-form-checkbox v-model="checked" name="check-button" switch size="lg">
                      ¿Tienes por hacer un reporte de novedad de nómina?
                    </b-form-checkbox>
                  </div>
                  <div class="col-md-3 text-center mb-3 mt-3">
                    <b>ver información</b>
                  </div>
                </div>   
              </div>
            </div>
            <div class="col-md-4">
              <div class="card">
                <div class="card-header">
                  <b>Lista de seleccionados:</b>
                </div>
                <div class="card-body">
                  <h5 class="card-title"><em>Aún no has seleccionado ningún empleado.</em></h5>
                  <p class="card-text"></p>
                </div>
              </div>
            </div>
          </div>
          <hr>
          <div class="row">  
            <div class="col-md-12" v-if="checked">
              <h4> Seleccionar tipo de nómina a reportar</h4>
            </div>

            <div class="col-md-12" v-if="checked">
              <b-card no-body>
                <b-tabs pills card vertical nav-wrapper-class="w-25">
                  <b-tab title="Reemplazos" class="text-center" active>
                    <b-card-text>
                      <div class="card">
                        <div class="card-header text-left">
                          <b>Persona que realiza el reemplazo</b>
                        </div>
                        <div class="card-body mb-4">
                          <div>
                            <b-input-group
                              class="mb-3"
                            >
                              <b-form-input></b-form-input>
                              <b-input-group-append>
                                <b-button size="sm" text="Button" variant="outline-secondary">
                                  <span class="icon icon-search"></span>
                                  </b-button>
                              </b-input-group-append>
                            </b-input-group>
                          </div>
                          <table class="table table-hover">
                            <thead class="table-light">
                              <tr>
                                <th scope="col">Nombres y apellidos</th>
                                <th scope="col">Cédula</th>
                                <th scope="col">Cargo</th>
                                <th scope="col">Punto de venta</th>
                              </tr>
                            </thead>
                              <tbody>
                                <tr for="check1">
                                  <td>Luis Fernando Ortiz</td>
                                  <td>321654987</td>
                                  <td>Mesera <span class="icon icon-layout-edit success"></span></td>
                                  <td>Andino</td>
                                </tr>
                              </tbody>
                            </table>
                          <h5 class="card-title"><em>Aún no has seleccionado ningún empleado.</em></h5>
                          <p class="card-text"></p>
                        </div>
                        <div class="card-header text-left mt-4">
                          <b>Cuentanos a cerca de la novedad</b>
                        </div>
                        <div class="card-body">
                          <b-form-textarea
                            id="textarea"
                            v-model="text"
                            placeholder="Descripción de la novedad..."
                            rows="3"
                            max-rows="6"
                          ></b-form-textarea>
                        </div>
                      </div>
                    </b-card-text>
                  </b-tab>
                  <b-tab title="Rotativos" disabled><b-card-text></b-card-text></b-tab>
                </b-tabs>
              </b-card>
            </div>

            <div class="col-md-12 mt-3 text-center">
                <b-button variant="success" pill v-on:click="confirmar_reporte" size="lg">Confirmar reporte</b-button>
            </div>

            <b-modal id="modal-scoped" centered>
              <template>
                <div class="col-12 text-center">
                  <h1 class="display-1"><span class="icon icon-layout-edit"></span></h1>
                  <h3><b>¡Tu reporte se ha realizado exitosamente!</b></h3>
                  <p>¡No olvides que tu reporte de novedad depende de la confirmación de tu jefé de Zona!</p>
                </div>
              </template>
              
              <template #modal-footer="{ ok }" class="text-center">
                <div class="col-12 text-center">
                  <b-button pill class="text-center" size="lg" variant="success" @click="ok()">
                    Entendido
                  </b-button>
                </div>
              </template>
            </b-modal>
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
import HeadingUser from "@/components/user/HeadingUser.vue";
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";

export default {
  name: "tipshiftReport",
  components: {
    MainBarMenu,
    //TemplateLetter,
    HeadingUser,    
  },
  data() {
    return {
      checked: false, 
      text: '',
      serverPath: serverConfig.permisosURL,
      error: {
        flag: false,
        class: "", //is-valid
        message: "",
      },
      success: {
        flag: false,
        class: "", //is-invalid
        message: "",
      },
      startHour: null,
      endHour: null,
      bp: '',
      msjModal: '',
      flagPath: 0,
      unDiaPermiso: '',
      fechaIni: null,
      fechaFin: '',
      motivoPermiso: '',
      ciudadActividad: '',
      country: {//47
        code: 'ALB',
        id: 2,
        name: 'ALBANIA'
      },
      colaboradores: [null],
      colaborador: [],
      approversName:[],
      bpsNames:[],
      bpName:'',   
      horaIda: '6am',
      horaRegreso: '6pm',
      ticket: false,
      type: 'Nacional',
      viaticos: false,
      infoAdicional: null,
      trabajadores: [],
      aprobadores: [],
      approverSel: [],
      societyHour: false,
      availabilityTkts: true,
      nationalDays: 0,
      internationalDays: 0,
      minDate: new Date(),
      dayBusiness: true,
      //inputs: 1,
      society: {
        id: 0,
        name: ''
      },
      site: '',
    };
  },
  beforeMount() {
    //this.actGetAvailability().then(() =>{
      this.actCheckHoliday(this.formatDate(new Date())).then((response) =>{            
        let date = new Date();
        if(date.getDay() == 6 || date.getDay() == 0 || response.message == true){              
          this.dayBusiness=false;
        }
        
        if(/*this.availability.licenses === true &&*/ this.dayBusiness === true){

          this.availabilityTkts = this.availability.tickets;

          this.actGetSettings().then(() =>{
            this.nationalDays = this.settings.data.national_tickets_days;
            this.internationalDays = this.settings.data.international_tickets_days;
          });         

          this.actGetBP().then(() =>{
            this.bps.data.forEach(x => this.bpsNames.push(x.name))
          });
          this.actGetSocieties();
          this.actGetCities();
          this.actGetStates();
          this.actGetCountries();
        }
        else{
          this.flagPath = 1;
          this.$refs['my-modal-availability'].show();
        }
      });

    /*}).catch((response) => {
      this.error.flag = true;
      this.error.class = "is-invalid";
      this.error.message = "No se pudo conectar al servicio: "+response;
    });*/
  },
  computed: {    
    ...mapState("modCore", ["user", "userData"]),
    ...mapState("modRequest",[
      "bps",
      "workers",
      "loading",
      "availability",
      "societiesHours",
      "settings",
      "cities",
      "countries",
      "states",
      "societies",
      "allSites"
      ]),

    fechaFin2: function() {      
      return (this.unDiaPermiso) ? this.fechaIni : this.fechaFin;
    },

    ciudadActividad2: function() {      
      return (this.type=='Nacional') ? this.ciudadActividad.name : this.ciudadActividad+", "+this.country.name;
    },

    diffDate: function(){
      let currentDay = new Date();
      let fechaInitial = (this.fechaIni) ? new Date(this.fechaIni) : currentDay;
      var timeDiff = Math.abs(fechaInitial.getTime() - currentDay.getTime());      
      return Math.ceil(timeDiff / (1000 * 3600 * 24));      
    },

    /*inputs: function(){
      //var cont=0;
      for(let i=0; i<this.colaboradores.length; i++){
        if(this.colaboradores[i] == null){
          const index = this.colaboradores.indexOf(i);
          if (index > -1) {
            this.colaboradores.splice(index, 1);
          }
        }
      }
      return this.colaboradores;
    },*/
  }, 
  
  methods:{
    ...mapActions("modRequest", [
      "actSaveRequest",
      "actGetBP",
      "actGetWorkers",
      "actGetAvailability",
      "actGetSocietiesInfo",
      "actGetSocieties",
      "actGetSettings",
      "actGetCities",
      "actGetStates",
      "actGetCountries",
      "actCheckHoliday",
      "actGetAllSitesBP"
    ]),

    confirmar_reporte(){
      this.$bvModal.show('modal-scoped');
    },

    async SendRequest() {

      this.validateSel(); // Controla que los aprobadores correspondan a cada colaborador.

      // Elimina null del listado de colaboradores.
      var colaboradoresTmp = this.colaboradores;
      this.colaboradores = colaboradoresTmp.filter(function(x) {
            return x !== null;
          });

      if(this.unDiaPermiso == true){
        if(!this.startHour){
          this.showModal('Debe seleccionar una hora de inicio.',0);
          return false;
        }
        if(!this.endHour){
          this.showModal('Debe seleccionar una hora de fin.',0);
          return false;
        }
        if(this.endHour < this.endHour){
          this.showModal('La hora fin no puede ser menor a la hora de inicio.',0);
          return false;
        }
      }

      this.fechaFin = (this.unDiaPermiso == true) ? this.fechaIni : this.fechaFin;
      
      if(this.fechaIni <= this.fechaFin){
        if(this.fechaIni && this.fechaFin && this.colaboradores.length > 0 /*&& this.infoAdicional*/){
          let data = null;
          let information = [];
          this.error.flag = false;
          this.error.class = "";

          // Elimina valores undefined del array
          var approverSel2 = this.approverSel.filter(function(x) {
            return x !== undefined;
          });
          //alert(JSON.stringify(approverSel2));
          //Valida que todos los colaboradores tengan seleccionado un Aprobador
          if(approverSel2.length >= this.colaboradores.length){

            let horaini = (this.startHour) ? this.startHour.split(':') : null;
            let horafin = (this.endHour) ? this.endHour.split(':') : null; 

            for(let i=0; i<this.colaboradores.length; i++){
              if(information.findIndex(x => x.sharp_id === this.colaboradores[i].sharp_id) === -1){ //Valida que no hayan colaboradores repetidos                
                information.push({
                  "sharp_id" : this.colaboradores[i].sharp_id,
                  "type" : this.type,
                  "approver_id" : approverSel2[i].id,
                  "destination_country_id": (this.type=='Nacional') ? '47' : this.country.id,
                  "destination_department_id": (this.type=='Nacional') ? this.ciudadActividad.department_id : '100',
                  "destination_city_name" : this.ciudadActividad2,
                  "departureTime" : this.horaIda,
                  "returnTime" : this.horaRegreso,
                  "viaticReminder" : this.viaticos
                })
              }
            }
            data = {
                    'society_id': this.society.id,
                    'businessPartner_id': this.bp.id,
                    'startDate': this.fechaIni,
                    'endDate': (this.unDiaPermiso) ? this.fechaIni : this.fechaFin, //Valida si es solo una fecha
                    'startHour': (horaini) ? horaini[0]+':'+horaini[1] : null,
                    'endHour': (horafin) ? horafin[0]+':'+horafin[1] : null,
                    'reason': this.motivoPermiso,
                    'additionalInfo': this.infoAdicional, // != null) ? this.infoAdicional : 'info',
                    "tickets" : this.ticket,
                    'information': information
                  };
            //alert(JSON.stringify(data));
            let response = await this.actSaveRequest(data);
            if (response.message == true) {            
              this.showModal('La solicitud se envio con exito!',1);
            }     
            else{
              this.error.flag = true;
              this.error.class = "is-invalid";
              this.error.message = "Los datos no se guardaron correctamente: "+JSON.stringify(response);        
            }
          }
          else{
            this.showModal('Debe seleccionar todos los aprobadores.',0);
          }
        }            
        else{
          this.showModal('Existen campos sin diligenciar (FECHAS, COLABORADORES',0);
        }
      }  
      else{
        this.showModal('La fecha Inicial no puede ser menor a la fecha Final.',0);
      }
    },

    validateElement(){
      //alert(JSON.stringify(e));
      for(let i=0; i<this.colaboradores.length; i++){
        if(this.colaboradores[i] == null){
          //const index = this.colaboradores.indexOf(i);
          //if (index > -1) {
            this.colaboradores.splice(i, 1);
          //}
        }
      }
    },

    unDiaPermisoF(){
      //alert(this.unDiaPermiso);
      this.fechaFin = (this.unDiaPermiso === true) ? this.fechaIni : this.fechaFin;
    },

    loadApprovers(data){
      //alert(JSON.stringify(data[data.length-1].sharp_id));      
      this.actApproverSggsted(data[data.length-1].sharp_id).then(() =>{
        this.colaboradores[data.length-1]['approvers'] = this.approvers.data;
      }).catch((response) => {
              this.error.flag = true;
              this.error.class = "is-invalid";
              this.error.message = "No se pudo conectar al servicio: "+response;
            });

    },

    setBp(){
      this.bps.data.forEach(x => {
        if(x.name === this.bpName){
          this.bp = {
            id: x.id,
            text: x.name,
            sharp_id: x.sharp_id,
            city: x.site.city.name,
            society: x.society.name,
            society_id:x.society_id} 
        }
      })
      this.bpInfo()
    },

    bpInfo(){
      var data = [];
      this.colaboradores = [null];
      this.approverSel = [];
      this.actGetSocietiesInfo(this.bp.sharp_id).then(() =>{
        this.societyHour = this.societiesHours.message;
      });
      data[0] = this.user.labor_union_admin_id;
      data[1] = this.bp.society_id;
      data[2] = this.bp.id;

      this.actGetWorkers(data).then(() =>{
        this.workers.approvers.forEach(x => this.approversName.push(x.name))
      });

      this.society = {
        name:this.bp.society,
        id:this.bp.society_id
      }
    },

    SocietiesInfo(){
      var data = [];
      this.colaboradores = [null];
      this.approverSel = [];

      this.actGetAvailability(this.society.id).then(() =>{
          if(this.availability.licenses === true){
            //this.actGetAllSitesBP(this.bp.id);
            this.actGetSocietiesInfo(this.bp.sharp_id).then(() =>{
                        this.societyHour = this.societiesHours.message;
                      });
            data[0] = this.user.labor_union_admin_id;
            data[1] = this.society.id;
            data[2] = this.bp.id;

            this.actGetWorkers(data);

            this.bp.society = this.society.name
          }
          else{
            this.flagPath = 0;
            this.$refs['my-modal-society'].show();
          }
      });

    },

    validateSel(){
      this.colaboradores.forEach((worker,i) => {
        if(worker == null){
          this.approverSel[i] = undefined;
        }
      });
    },

    cleanCity(){
      this.ciudadActividad = '';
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

     hideModalAvailability(){
       this.$router.push({ path: '/solicitudes' });
     },

     hideModalSociety(){
       this.society = [];
       this.$refs['my-modal-society'].hide();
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
        font-family: "Open Sans";
        background: #E9ECEE;
        color: #1C3A4E;
        font-weight: bold;
        //border-radius: 50px;
        height: 32px;
        font-size: 14px;
        text-align: left !important;   
        padding-left: 5%;
        padding-right: 5%;
        outline: none;
        border: none;
        &:hover {
          background: darken(#cddce6, 5);
          border: none;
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

        .button3{          
          border-radius: 50px;
          font-family: "Open Sans";
          color: #1c3a4e;
          font-size: 20px;
          border: 0 none;
          outline: none;
          text-decoration: none;
          border: 2px solid #1c3a4e;
          /*&:hover {
              text-decoration: none;
              color: #ffffff;
              background: darken(#1c3a4e, 5);
          }*/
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
    text-align: center !important;  
  } 
  .p3 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: 600;
    font-size: 12px;
    line-height: 16px;
    color: #999797;
  }
  .center {
    display: flex;
    align-items: center;
  }

  .button4 {
    background: #99A6AF;
    color: #ffffff;
    border-radius: 8px;
    height: 20px;
    font-size: 8px;
    text-align: left !important;   
    padding-left: 5%;
    padding-right: 5%;
    &:hover {
      background: darken(#99A6AF, 5);
    }
  }   
  .collapsed > .when-opened,
      :not(.collapsed) > .when-closed {
          display: none;
      }

  .centerImg2 {
    vertical-align: middle;
    position: relative;
    bottom: 2px;
    padding-right: 2%;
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
    /*vertical-align: middle;
    position: relative;
    bottom: 1px;
    border-radius: 20%;*/
    width: 1.3em;
    height: 1.3em;
    
    border-radius: 30%;
    vertical-align: middle;
    border: 1px solid #ddd;
    -webkit-appearance: none;
    //outline: none;
    //cursor: pointer;
  }

  .mycheck:checked {
    background-color: #1C3A4E;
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
    background-color: #779B49;
  }

  input:focus + .slider {
    box-shadow: 0 0 1px #779B49;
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

  .style-filter .vs__search::placeholder,
  .style-filter .vs__dropdown-toggle,
  .style-filter .vs__dropdown-menu {
    background: #dfe5fb;
    border: none;
    color: #394066;
    text-transform: lowercase;
    font-variant: small-caps;
    font-size: 11px;
    line-height: 12px;
  }

  .style-filter .vs__clear,
  .style-filter .vs__open-indicator {
    fill: #394066;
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

  .nav-item{
    text-decoration-color: #1c6776 !important;
    border-left-color:#1c6776 !important;
    border-left-width: thick !important;
    background-color: rgba(0, 0, 0, 0.03) !important;
  }

  .card-header{
    background-color: none !important;
  }
}
</style>