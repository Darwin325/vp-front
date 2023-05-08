
<template>
  <div id="absenteeism">
    <div class="p-2">
      <div class="d-flex align-items-center justify-content-start">
        <img class="centerImg1 mr-3" src="@/assets/images/icons/event_seat_2.svg" width="25px">
        <h3 class="title-h3">Ausentismos</h3>
      </div>

      <!-- Bottones de opciones -->
      <div class="mt-5 p-0 col-12 d-flex align-items-center justify-content-between">
        <router-link :to="'../../employee'"
                     class="button-v2 no-border-primary d-flex align-items-center float-right">
          <div class="textButtonColapse m-3 d-flex align-items-center justify-content-between">
            <p class="m-0 pr-2">Volver</p>
            <span>
              <img class="centerImg1 arrow" src="@/assets/images/icons/ht_icon_history.svg" width="15px" />
            </span>
          </div>
        </router-link>
      </div>
      <!-- end -->
      <!-- Formulario de edicion -->
      <div class="history-absenteeism mt-5">
        <div class="history-grib row">

          <p class=" col-12 title-form-history">Fecha y hora de registro </p>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Fecha y hora de registro</label><input type="text"  :value="absenteeism.created" class="form-control form-control" placeholder="2/12/2026" id="__BVID__88"><!----><!----><!----></div>
            </fieldset>
          </div>
          <p class=" col-12 title-form-history mb-4 mt-5">Caracterización</p>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
                <label>Tipo de ausentismo</label>
              <v-select placeholder="Selecciona tipo de ausentismo" class="mt-4 col-12 p-0" label="name" :options="typesAbsenteeism" v-model="typeAbsence" @search="filterTypesAbs" @input="actGetRiskClassification(), checkTypeOfAbs()">
                <template slot="no-options">
                  Ningun resultado encontrado...
                </template>
              </v-select>

            </div>
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Clasificación del riesgo o peligro</label></div>
              <v-select placeholder="Selecciona clasificación del riesgo o peligro" class="mt-4 col-12 p-0" label="name" :options="riskClassification" v-model="riskClassificationSelected" @search="filterRiskClassification" @input="actGetGroupsDiagnostics(), disableFirstStep()">
                <template slot="no-options">
                  Ningun resultado encontrado...
                </template>
              </v-select>
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Grupo de diagnóstico</label></div>
              <v-select placeholder="Selecciona grupo de diagnóstico" class="mt-4 col-12 p-0" label="code_name" :options="groupsDiagnostics" v-model="groupDiagnostic" @search="filterGroupsDiagnostics" @input="filterDiagnosticsByGroup">
                <template slot="no-options">
                  Ningun resultado encontrado...
                </template>
              </v-select>
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Diagnóstico</label></div>
              <v-select placeholder="Selecciona el diagnóstico" class="mt-4 col-12 p-0" label="code_name" :options="diagnostics" v-model="diagnosticSelected" @search="filterGroupsDiagnostics">
                <template slot="no-options">
                  Ningun resultado encontrado...
                </template>
              </v-select>
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Emisor de la ausencia</label></div>
              <b-form-select class="mt-4" v-model="selectedIssuer" :options="optionsIssuer"></b-form-select>
            </fieldset>
          </div>
          <p class=" col-12 title-form-history mb-4 mt-5">Detalle</p>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
               <label>Fecha de inicio del ausentismo</label></div>
               <b-form-datepicker
                :date-format-options="{ year: 'numeric', month: 'short', day: '2-digit', weekday: 'short' }"
                v-model="reportFrom"
                class="mb-3"
                locale="es-CO"></b-form-datepicker>
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Fecha final del ausentismo</label></div>
              <b-form-datepicker
                            :date-format-options="{ year: 'numeric', month: 'short', day: '2-digit', weekday: 'short' }"
                            :min="reportFrom"
                            v-model="reportTo"
                            class="mb-2"
                            locale="es-CO"></b-form-datepicker>
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Total de días perdidos</label></div>
              <input @keyup="getHours"
                               class="mt-4"
                               type="number"
                               v-model="daysAbs"
                               name=""
                               min="1"
                               :max="get_difference_register_absenteeism"
                               placeholder="Días perdidos" autofocus>
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Horas de ausencia</label></div>
              <input class="mt-4"
                               type="number"
                               v-model="hoursAbs"
                               name=""
                               min="8"
                               :max="get_difference_register_absenteeism_hours"
                               placeholder="Horas de ausencia" autofocus>
            </fieldset>
          </div>
          <p class=" col-12 title-form-history mb-4 mt-5">Descripción</p>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Descripción de la ausencia </label></div>
              <textarea v-model="descriptionAbs" type="text" name="" id="" placeholder="Descripción de la ausencia" rows="10" heigth="200px" ></textarea>
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Médico que emite la incapacidad</label></div>
              <input class="mt-4 mb-3"
                  type="text"
                  v-model="medicalDisability"
                  name=""
                  placeholder="Escribe el nombre del médico">

            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Origen de la incapacidad</label></div>
              <b-form-select class="mt-4 mb-3" v-model="inabilityOrigin" :options="optionsOrigen"></b-form-select>
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
               <label>IPS que emite la incapacidad </label></div>
               <input class="mt-4 mb-3"
                  type="text"
                  v-model="incapacityIps"
                  name=""
                  placeholder="Selecciona el estado del certificado del ausentismo">
            </fieldset>
          </div>
          <div class="col-12 col-md-6 my-2">
            <fieldset class="form-group " cols="6"><!----><div>
              <label>Estado del certificado del ausentismo</label></div>
              <b-form-select class="mt-3" v-model="selectedCertificate" :options="optionsCertificate"></b-form-select>
            </fieldset>
          </div>
          <div class="mt-2 mb-5 col-12">
            <button class=" btn btn-success" @click="SaveEditAbs()">Guardar Cambios</button>
          </div>
        </div>
      </div>
      <!-- end Formulario de edicion -->

      <!-- 3 MODAL PROCESO EXITOSO  -->
      <b-modal id="modal-success" hide-footer centered no-close-on-backdrop>
        <div class="col-12 d-flex flex-column align-items-center">
          <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
          <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
          <p class="pt-5">{{ message.message }}</p>
          <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-success'),refreshData()">Entendido</button>
        </div>
      </b-modal>

      <!-- 4 MODAL PROCESO FALLIDO -->
      <b-modal v-if="error.message" id="modal-fail" hide-footer centered no-close-on-backdrop>
        <div class="col-12 d-flex flex-column align-items-center">
          <img class="centerImg1" src="@/assets/images/icons/close.svg" width="20%">
          <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
          <p class="pt-5">{{error.message}}</p>
          <button class="mt-5 mb-5 col-6 btn btn-danger" @click="$bvModal.hide('modal-fail'),refreshData()">Entendido</button>
        </div>
      </b-modal>
    </div>
  </div>
</template>

<script>
import { mapState,mapActions } from "vuex";
import Pagination from "laravel-vue-pagination";
import PieChart from "@/components/charts/PieChart.js";
import Multiselect from 'vue-multiselect'
export default {
  components: {
    PieChart,
    Pagination,
    Multiselect
  },
  props: {
    dataUser:{},
    userAbs:{},
    nameStadistcs:{},
    totalAbsenteeism:{},
    time:{},
    filterButton:Boolean,
    HistoryButtonAbs:Boolean,
    stadistics: String,
    pagination:Boolean

  },
  data() {
    return {

      //   Variables del filtro
      filterFrom:'',
      filterTo:'',
      optionsDiagFilter:[{value:null,text:'Diagnóstico'}],
      optionsAbsFilter:[],
      selectedDiagFilter:{value:null,text:'Diagnóstico'},
      selectedAbsFilter:[],
      popoverShow:false,

      //   Variables del Historial
      fieldsHistoryAbs:[],
      itemsHistoryAbs:[],
      chartLabels: {},
      chartData: {},
      buttonCancellConfirm:'',
      buttonSaveConfirm:'',
      textConfirm:'',
      selectedCertificate:null,
      selectedIssuer:null,
      groupDiagnostic:'',
      typeAbsence:'',
      diagnosticSelected:'',
      riskClassificationSelected:'',
      datatableEmployeeModal: {
        columns:[],
        rows:[]
      },
      datatableAbs: {
        total: 18,
        perPage: 20,
        columns: [],
        rows: [],
      },
      tableConfirm1: {
        columns:[
          {
            label: "Tipo",
            field: "type",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
          {
            label: "Diagnostico CIE XI",
            field: "cie",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
          {
            label: "Emisor",
            field: "issuer",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
        ],
        rows:[]
      },
      tableConfirm2: {
        columns:[
          {
            label: "Clasificación del origen del peligro / Riesgo que generó el ausentismo",
            field: "clasification",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          }
        ],
        rows:[]
      },
      tableConfirm3: {
        columns:[
          {
            label: "Fecha de Inicio",
            field: "dateStart",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
          {
            label: "Fecha final",
            field: "dateEnds",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
          {
            label: "Días perdidos",
            field: "days",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
          {
            label: "Horas de ausencia",
            field: "hours",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
        ],
        rows:[]
      },
      tableConfirm4: {
        columns:[{
          label: "Descripción",
          field: "description",
          align: "center",
          headerClass: "theading",
          interpolate: true,
          sortable: false
        }],
        rows:[]
      },
      tableConfirm5: {
        columns:[
          {
            label: "Medico emisor",
            field: "medico",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
          {
            label: "IPS emisor",
            field: "ips",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
          {
            label: "Origen incapacidad",
            field: "origen",
            align: "center",
            headerClass: "theading",
            interpolate: true,
            sortable: false
          },
        ],
        rows:[]
      },
      tableDescription: '',
      tabIndex:1,
      optionsIssuer:[{value:null,text:'Seleccione el emisor de la ausencia'}],
      optionsCertificate:[{value:null,text:'Estado del certificado de la Incapacidad'}],
      optionsOrigen:[{value:null,text:'Seleccione el origen de la Incapacidad'}],
      reportFrom: '',
      reportTo: '',
      dateAbs:'',
      daysAbs:'',
      hoursAbs:'',
      descriptionAbs:'',
      editAbsForm:false,
      showTitles:false,
      inabilityOrigin: '',
      medicalDisability: '',
      incapacityIps: '',
      riskDanger: null,  //classification_of_risk_or_danger
      diagnosticGroup: null, //diagnostic_group,
      emitterAbsence: null,  //emitter_of_absence
      dataErrors: [],
      showNextStep: true,
      file:'',
      processingSaveAbsenteeism: false
      ,errosSaveAbsenteeism: [],
      dataErrorsRegister: []
      ,stadisticsColors: []
    }
  },
  computed: {
    get_difference_register_absenteeism () {
      return (this.get_date_difference(this.reportFrom, this.reportTo) + 1)
    },
    get_difference_register_absenteeism_hours () {
      return (this.get_difference_register_absenteeism * 8)
    },
    ...mapState("modOhAnalyst", [
      "loading",
      "loading2",
      "error",
      "message",
      "employeeInfo",
      "typesAbsenteeism",
      "groupsDiagnostics",
      "diagnostics",
      "riskClassification",
      "listsAbsenteeism",
      "absenteeism",
      "historyAbs",
      "filters",
      "detailAbs",
    ]),
    ...mapState("modCore", ["user"])
  },
  beforeMount() {
    this.viewAbs(this.$route.params.eid)
  },
  watch: {
    reportTo() {
      if (this.reportFrom != null) {
        this.daysAbs = this.get_difference_register_absenteeism
        this.hoursAbs = this.get_difference_register_absenteeism_hours
      }
    }
  },
  methods: {
    ...mapActions("modOhAnalyst", [
      'actGetEmployeeInfo',
      'actGetTypesAbsenteeism',
      'actGetGroupsDiagnostics',
      'actGetDiagnostics',
      'actGetRiskClassification',
      'actGetListsAbsenteeism',
      'actSaveAbsenteeism',
      'actGetAbsenteeism',
      'actGetHistoryOfAbsenteeism',
      'getHistoryAbs',
      'actFilterEmployeeDetail',
      'actGetDetailAbsenteeism',
      'actActAbsenteeism',
    ]),
    refreshData(){
      this.$emit('change:reload-data')
    },
    getHours(){
      if (this.daysAbs < 1 || this.hoursAbs < 8) { return }
      this.hoursAbs = this.daysAbs * 8
    },
    filterTypesAbs(search,loading){
      loading(true)
      this.actGetTypesAbsenteeism(search).then(()=> loading(false))
      this.disableFirstStep();
    },
    filterGroupsDiagnostics(search,loading){
      loading(true)
      this.actGetGroupsDiagnostics(search).then(()=> loading(false))
      this.disableFirstStep();
    },
    filterRiskClassification(search,loading){
      loading(true)
      this.actGetRiskClassification(search).then(()=> loading(false))
      this.disableFirstStep();
    },
    filterDiagnosticsByGroup(){
      let search = {
        group:this.groupDiagnostic.id
      }
      this.actGetDiagnostics(search)
      this.disableFirstStep();
    },
    filterDiagnostics(name,loading){
      loading(true)
      let search = {
        search:name
      }
      this.actGetDiagnostics(search).then(() => { loading(false) })
      this.disableFirstStep();
    },
    checkTypeOfAbs(){
      if(!this.absenteeism.options){
        this.diagnosticSelected = ''
        this.riskClassificationSelected = ''
      }
      this.showTitles = true
      this.riskDanger = this.typeAbsence.options.classification_of_risk_or_danger; // true or false
      this.diagnosticGroup = this.typeAbsence.options.diagnostic_group; // true or false
      this.emitterAbsence = this.typeAbsence.options.emitter_of_absence; // true or false
    },
    viewAbs(id){
      this.editAbsForm = false
      this.actGetAbsenteeism(id).then(() => {
        console.log(this.absenteeism)
        this.datatableEmployeeModal.columns = [
          {
            label: "Nombres y apellidos",
            field: "name",
            align: "center",
            headerClass: "theading",
            sortable: false
          },
          {
            label: "Área",
            field: "area",
            align: "center",
            headerClass: "theading",
            sortable: false
          },
          {
            label: "Cargo",
            field: "charge",
            align: "center",
            headerClass: "theading",
            sortable: false
          },
          {
            label: "Fecha de ingreso",
            field: "startDate",
            align: "center",
            headerClass: "theading",
            sortable: false
          },
        ]
        this.datatableEmployeeModal.rows=[]
        this.datatableEmployeeModal.rows.push({
          name:this.dataUser.employee,
          area:this.dataUser.area,
          charge:this.dataUser.charge,
          startDate:this.dataUser.created_at ?? 'Aún no tiene registro',
        })
        this.tableConfirm1.rows = []
        this.tableConfirm2.rows = []
        this.tableConfirm3.rows = []
        this.tableConfirm4.rows = []
        this.tableConfirm5.rows = []

        // const values = {
        //   null: this.no_apply,
        //   not_apply: this.no_apply
        // }
        this.tableConfirm1.rows.push({
          type:this.absenteeism.type_absenteeism_name,
          cie:(this.absenteeism.diagnostic_name == null? this.no_apply() :this.absenteeism.diagnostic_name),
          issuer: this.absenteeism.transmitter,
        })
        this.tableConfirm2.rows.push({
          clasification:(this.absenteeism.risk_classification_name == null? this.no_apply() :this.absenteeism.risk_classification_name)
        })

        this.tableDescription = this.absenteeism.description

        this.tableConfirm4.rows.push({
          description:this.absenteeism.description
        })

        this.tableConfirm5.rows.push({
          medico:this.absenteeism.doctor_name,
          ips:this.absenteeism.ips,
          origen:this.absenteeism.origin,
        })


        this.tableConfirm3.rows.push({
          dateStart:this.absenteeism.start_date,
          dateEnds:this.absenteeism.end_date,
          days:this.absenteeism.days,
          hours:this.absenteeism.hours
        })
        this.selectedCertificate = this.absenteeism.status
        this.typeAbsence = this.absenteeism.type_absence;
        this.riskClassificationSelected = this.absenteeism.risk_classification_name;
        this.groupDiagnostic = this.absenteeism.group_diagnostic_name;
        this.diagnosticSelected = this.absenteeism.diagnostic_name;
        this.selectedIssuer = this.absenteeism.transmitter;
        this.actGetListsAbsenteeism().then(() => {
          this.optionsIssuer = []
          this.listsAbsenteeism.transmitter.forEach(x => {
            this.optionsIssuer.push({
              value: x,
              text: x.name
            })
          });
          // this.selectedIssuer = this.absenteeism.transmitter;
          for (let index = 0; index < this.optionsIssuer.length; index++) {
            if (this.optionsIssuer[index].value.id === this.absenteeism.transmitter_id) {
              this.selectedIssuer = this.optionsIssuer[index].value
            }
          }
          this.optionsCertificate = []
          this.listsAbsenteeism.status_certificate.forEach(x => {
            this.optionsCertificate.push({
              value: x,
              text: x.name
            })
          })
          this.optionsCertificate.forEach(x => {
            if (x.value.id == this.absenteeism.state_id) {
              this.selectedCertificate = x.value
            }
          })
          this.listsAbsenteeism.origin.forEach(x => {
            this.optionsOrigen.push({
              value: x,
              text: x.name
            })
          })
          this.optionsOrigen.forEach(x => {
            if (x.value != null && x.value.id == this.absenteeism.origin_id) {
              this.inabilityOrigin = x.value
            }
          });
        })
        this.reportFrom = this.absenteeism.start_date
        this.reportTo = this.absenteeism.end_date
        this.daysAbs = this.absenteeism.days
        this.hoursAbs = this.absenteeism.hours
        this.descriptionAbs = this.absenteeism.description
        this.medicalDisability = this.absenteeism.doctor_name
        this.incapacityIps = this.absenteeism.ips
      })
    },
    no_apply () {
      return 'No Aplica'
    },
    SaveEditAbs() {
      let data = {
        "start_date": this.reportFrom,
        "end_date": this.reportTo,
        "days": this.daysAbs,
        "hours": this.hoursAbs,
        "core_employee_id": this.dataUser.id,
        "type_absence_id": this.typeAbsence.id != undefined ? this.typeAbsence.id : this.absenteeism.type_absence_id,
        "diagnosis_cie_id": this.diagnosticSelected.id != undefined ?  (this.diagnosticSelected == '' ? null : this.diagnosticSelected.id) : this.absenteeism.group_diagnostic_id,
        "risk_classification_id": (this.riskClassificationSelected == '' ? null : this.riskClassificationSelected.id),
        "transmitter": this.selectedIssuer.id,
        "description": this.descriptionAbs,
        "status": this.selectedCertificate.id,
        "id": this.absenteeism.id,
        "origin_of_disability" : this.inabilityOrigin.id != undefined ? this.inabilityOrigin.id : this.getOriginDisability(),
        "physician_who_issues_disability":  this.medicalDisability,
        "ips_issuing_disability": this.incapacityIps
      }
      this.actActAbsenteeism(data).then(() => {
        // if(this.error.message){
        //   this.$root.$emit('bv::hide::modal','modal-confirm')
        //   this.$root.$emit('bv::show::modal','modal-fail')
        // }else{
          this.$root.$emit('bv::hide::modal','modal-confirm')
        //   this.$root.$emit('bv::show::modal','modal-success')
        // }
      })
    }
  }
}
</script>

<style lang="scss">

#popover {
  font-family: 'Ubuntu';
  font-style: normal;
  font-size: 16px;
  border: 0;
  height: auto;
  word-wrap: break-word;
  p {
    font-size: 12px;
  }
}
.b-popover {
  border-radius: 10px;
  border: 0;
  font-family: 'Ubuntu';
  font-style: normal;
  font-size: 16px;

  p.separate{
    color: #0075FF;
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    letter-spacing: 0em;
  }
  .popover-header{
    border-radius: 10px;
  }
  .popover-body{
    max-width: 400px;
    .b-form-datepicker{
      padding: 3px;
      border: #d8d8d8 1px solid !important;
    }
    select, input{
      padding: 5px;
      height: 40px;
      border-radius: 8px;
    }
  }
}

.btn .b-icon.bi, .nav-link .b-icon.bi, .dropdown-toggle .b-icon.bi, .dropdown-item .b-icon.bi, .input-group-text .b-icon.bi {
  color: var(--main-primary-color);
  font-size: 130%;
}

.popover-body {
  width: 348px;
  height: auto;
  word-wrap: break-word;

  /* Neutral / White */
  background: #FFFFFF;

  /* Neutral / Gray blue light */
  border: 1px solid #F5F5F5;

  /* Mid */
  box-shadow: 0px 0px 9px rgba(0, 0, 0, 0.14);
  border-radius: 8px;
}

.multiselect__option--highlight {
  background: var(--main-primary-color);
}

.multiselect__option--highlight::after {
  background: var(--main-primary-color);
}

.multiselect__tag {
  background: var(--main-primary-color);
}

.multiselect__tag-icon::after {
  background: var(--main-primary-color);
}

.multiselect__tag-icon:hover {
  background: var(--main-primary-color);
}



#absenteeism{
  input {
    width: 100%;
    border: 1px solid #ced4da;
    border-radius: 10px;
  }
  .vs__selected-options input {
    border: none; 
  }
  textarea {
    width: 100%;
    border: 1px solid #ced4da;
    border-radius: 10px;
    margin-top: 1.5rem !important;
    margin-bottom: 1rem !important;
  }
  .b-form-btn-label-control {
    height: 50px;
    align-items: center;
    border-radius: 10px;
  }
  .btn-success {
    margin-top: 60px;
    padding: 14px;
    border-radius: 10px;
    font-size: 12px;
  }

  .cardEstadistics {
    border: 1.0263px solid #F5F5F5;
    border-radius: 25px;
    p{
      font-size: 12px;
    }
  }
  .custom-select{
    padding: 10px 10px;
    font-size: 15px;
    height: 50px;
    border-radius: 10px;
  }
  .btn-create{
    padding: 12px;
    border: none;
    color: white;
    display: flex;
    align-items: center;
    transition: 0.5s;
    span {
      font-size: 30px;
      line-height: 0;
      margin: 0 5px;
      font-weight: 500;
    }
  }
  .btn-create:hover{
    background-color: #7A7CFF;
    box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.4);
  }
  /*.status{
      padding: 5px 15px;
      border-radius: 20px;
  }*/
  .buttonColapse{
    padding: 6px 12px;
    gap: 4px;
    border: 2px solid #7A7CFF;
    color:#7A7CFF;
    font-size: 14px;
    border-radius: 100px;
  }
  .buttonColapse2{
    padding: 6px 12px;
    gap: 4px;
    color:#FFFFFF;
    font-size: 16px;
    background: #7A7CFF;
    border-radius: 4px;
  }
  .btn-outline-success:hover, .btn-success{
    color: white;
    background-color: #7A7CFF;
    border-color: #7A7CFF;
  }
  .btn-success:hover{
    background-color: #7A7CFF;
  }
  .regular{
    background-color: #FFFFFF;
    padding: 6px 12px;
    gap: 4px;
    border: none;
    color: #7A7CFF;
    border: 1px solid #5D5FEF;
    border-radius: 4px;

  }
  .table-views{
    box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
    border-radius: 8px;
    border:#DDDDDD solid 1px;
    padding: 0;
    margin: 30px 5px;
    font-size: 14px;
    .theading{
      width: 25%;
    }
  }
  .tableAbs{
    font-size: 14px;
    tbody tr{
      cursor: pointer;
    }
    tbody tr:hover{
      background-color: #F5F5F5;
    }
  }
  .t-head{
    background-color: #F5F5F5;
    padding: 5px 15px;
    text-align: left;
  }
  // input{
  //   padding: 10px 10px;
  //   font-size: 15px;
  //   height: 50px;
  //   border-radius: 10px;
  // }
  .theading{
    padding: 10px 10px;
    text-align: left;
  }
  tbody tr td {
    padding: 10px 2px;
  }
}
.history-absenteeism {
  label {
    color: #78909C;
  }
  .title-form-history {
    font: normal normal 700 16px/1 "Ubuntu";
    color: #004BD1;
  }
  .btn-save {
    width: max-content;
    display: block;
    padding: 12px;
    text-transform: uppercase;
  }
  .box-btn {
    margin-top: 50px;
  }
}

.modal-abs, #modal-edit-abs, #modal-history-abs {
  #loader2 {
    margin: 20px auto;
    z-index: 1;
    width: 100px;
    height: 100px;
    border: 15px solid #f3f3f3;
    border-radius: 50%;
    border-top: 15px solid #8f8f8f;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }
}
.modal-content .modal-abs{
  font-family: Open Sans;
  .status{
    padding: 5px 15px;
    border-radius: 20px;
  }
  h1{
    letter-spacing: 0em;
    text-align: left;
    font: normal normal 500 21px/24px "Ubuntu";
    width: 100%;
    text-transform: initial;
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 20px;
    &:before {
      content: '';
      background: url("../../assets/images/icons/permisos-block.svg") center/contain no-repeat;
      display: block;
      position: relative;
      width: 20px;
      height: 20px;
    }
  }
  select.custom-select, input{
    padding: 8px;
    font-size: 16px;
    height: 44px;
    border-radius: 8px;
    margin: 0;
  }
  .b-form-datepicker{
    padding: 5px 5px;
    font-size: 15px;
    border-radius: 10px;
    border: #AAAAAA 1px solid;
  }
  .charge{
    border: 1px dashed #DDDDDD;
    border-radius: 8px;
  }
  .modal-header{
    border: none;
  }
  .input-vp2, button{
    padding: 10px 10px;
    font-size: 15px;
    height: 50px;
    border-radius: 10px;

  }
  textarea:focus,input:focus{
    outline: none;
  }
  .btn-outline-success{
    border-radius: 20px;
    color: #7A7CFF;
    border-color: #7A7CFF;
  }
  .btn-outline-success:hover, .btn-success{
    color: white;
    background-color: #7A7CFF;
    border-color: #7A7CFF;
  }
  .btn-success:hover{
    background-color: #27a391;
  }
  .regular{
    background-color: white;
    border: none;
    color: #269887;
  }
  .delete{
    background-color: white;
    border: none;
    color: #DA1414;
  }
  h3{
    font-family: Open Sans;
    font-style: normal;
    font-weight: 600;
    font-size: 16px;
    line-height: 30px;
    text-align: center;
  }
  .detail{
    select.custom-select, input, textarea{
      padding: 10px 10px;
      font-size: 15px;
      height: 50px;
      border-radius: 10px;
      border: #AAAAAA 1px solid;
      width: 100%;
    }
    textarea{
      height: 150px;
    }
  }
  .nav-tabs{
    border: 1px solid #5D5FEF !important;
    width: max-content;
    margin: 0 auto;
    padding: 2px;
    border-radius: 50px;
    a{
      color: #B0BEC5 !important;
      padding: 5px 15px;
      margin: 0;
    }
    a.active {
      background: #5D5FEF;
      border-radius: 50px;
      border: 0;
      color: #ffffff !important;
      border-bottom: solid 3px;
      border-color: #7A7CFF;
    }
    a:hover {
      text-decoration: none;
      border: none;
    }
  }
  .table-views{
    height: fit-content;
    border-radius: 8px;
    padding: 0;
    .t-head{
      background-color: #F5F5F5;
      padding: 5px 15px;
      text-align: left;
      font-size: 15px;
    }
    thead tr{
      background-color: #EEF2FA;
      border-radius: 10px;
      text-align: left !important;
    }
    .theading{
      padding: 15px 10px;
    }
    th.theading span{
      font: normal normal normal 15px/1 "Ubuntu";
      color: #546E7A;
    }
    tbody tr {
      border-radius: 10px;
    }
    tbody tr td{
      padding: 15px 10px;
      font-size: 14px;
    }
    .buttonColapse, .buttonColapse:hover,.buttonColapse:active{
      background-color: transparent;
      border:none;
      box-shadow:none;
    }
  }
  .formulario{
    h3{
      font-size: 16px;
      color: #1C3A4E;
      font-weight: 600;
    }
    .vc-container{
      font-family: Poppins;
      box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
      border: none;
      .vc-grid-cell{
        margin: 5px;
      }
    }
  }
  .vs__selected {
    word-break: break-word;
    margin: 0 !important;
  }
  .vs__dropdown-toggle {
    border: 1px solid #B0BEC5;
    border-radius: 8px;
    padding: 0;
  }
  .vs__dropdown-toggle input {
    color: #78909C;
    font: normal normal 300 16px/1 "Ubuntu";
    &::placeholder {
      color: #78909C;
    }
  }
  .vs__actions .vs__clear {
    display: none;
  }
  .vs__selected-options {
     padding: 8px;
    font-size: 16px;
    min-height: 44px;
    border-radius: 8px;
    margin: 0;
    input  {
      position: absolute;
      top: 0;
      width: 100%;
    }
  }
  .detail .text-input {
    position: absolute;
    left: 16px;
    top: -6px;
    font: normal normal 300 12px/1 "Ubuntu";
    color: #78909C;
    background: #ffffff;
    flex: none;
    order: 0;
    flex-grow: 0;
    margin: 0px 4px;
    padding: 0px 4px;
    z-index: 9;
  }
}
#modal-edit-abs .modal-content .modal-abs{
  input, .b-form-btn-label-control, .custom-select, .vs__dropdown-toggle{
    border: none;
  }
}
</style>
