<template>
  <div id="diagnosticsForm">
        <div class="p-2 mx-auto mt-5">
            <div class="col-6 p-0 d-flex align-items-center">
                <img class="centerImg1 mr-2" src="@/assets/images/icons/face.svg" width="15px">
                <h3 class="m-0">Datos del trabajador</h3>
            </div>
            <p class="mt-4 choose">Busca algun trabajador por su nombre, cedula o Sharp ID</p>
            <v-select class="mt-3 col-6 p-0 " label="name_cc_sharp_id" :options="employeesBySearch" v-model="employee" @search="filterEmployees" @input="searchInfoEmployee(employee.id)">
                <template slot="no-options">
                No se encontro ningun trabajador
                </template>
            </v-select>
        </div>
        <div class="mt-5" v-if="loading" id="loader"></div>
        <div v-else class="p-2 mx-auto">
            <div v-if="!employee.id" class=" mt-5 text-center">
                <img class="centerImg1" src="@/assets/images/icons/select-category-stadistics.svg" width="20%">
                <p>Empecemos con la búsqueda de un trabajador</p>
            </div>
            <div v-else>

                <!-- informacion del trabajador -->

                <WorkerInfo :dataUser="employeeInfo.data.employee" />

                <!-- Tabla con enfermedades anteriores -->

                <div v-if="allDiagnostics.items[0]" class="shadow table-diagnostics">
                    <div class="header">
                        <p class="m-0">Diagnosticos registrados</p>
                    </div>
                    <div class="p-3">
                        <b-table
                        :items="allDiagnostics.items"
                        :fields="allDiagnostics.fields"
                        @row-selected="cellSelected"
                        select-mode='single'
                        selectable
                    >
                    <template #cell(diagnostic)="row">
                        <div class="d-flex justify-content-between">
                            <div>
                                {{row.item.diagnostic.diagnostic}}
                            </div>
                            <div>
                                <span class="icon-bin ml-3 icon" style="font-size:16px;color:#DA1414" @click="confirmDelete('Diagnóstico',row.item.diagnostic.id)"> </span>
                            </div>
                        </div>
                    </template>
                    </b-table>
                    </div>
                    <div
                        class="col-12 cont-pagination d-flex justify-content-center"
                    >
                        <Pagination
                        :data="tableDiagnostics"
                        :limit="10"
                        @pagination-change-page="getHistoryTableDiagnostics"
                        ></Pagination>
                    </div>
                </div>

                <!-- Tabs Formularios -->
                <div class="mt-5" v-if="loadingFD2 || loadingDiagnostics" id="loader"></div>
                <button v-if="!newDiagnosticForm" @click="newDiagnostic()" class="btn-create new-responsive mt-5">Agregar nuevo Diagnostico<span>+</span></button>

                <div v-if="newDiagnosticForm && !loadingFD2 && !loadingDiagnostics" class="mt-5">
                    <div class="d-flex justify-content-between align-items-center">
                        <h2 class="my-5 ">
                            <img class="centerImg1" src="@/assets/images/icons/notepad-green.svg" width="30px">
                            Detalle de la enfermedad
                        </h2>
                        <button v-if="button1 !== 'Crear Nuevo'" @click="newDiagnostic()" class="btn-create new-responsive mt-5">Agregar nuevo Diagnostico<span>+</span></button>
                    </div>
                    <b-tabs content-class="mt-3" v-model="tabIndex">
                         <!-- Primer TAB -->
                        <b-tab title="Caracterización">
                            <b-form class="form" @submit.prevent="firstFormAction()">
                                <div class="shadow">
                                    <div class="header">
                                        <p class="m-0">Caracterización</p>
                                    </div>
                                    <div class="col-12 d-flex flex-row m-0">
                                        <div class="col-6 p-4">
                                                <!-- grupo de diagnosticos -->
                                                <v-select placeholder="Busca algún grupo de Diagnosticos..." class="mt-3 col-12 p-0" label="code_name" :options="groupsDiagnostics" v-model="groupDiagnostic" @search="filterGroupsDiagnostics" @input="filterDiagnosticsByGroup" :required="true">
                                                    <template slot="no-options">
                                                        Ningun resultado encontrado...
                                                    </template>
                                                    <template #search="{attributes, events}">
                                                        <input
                                                        class="vs__search"
                                                        :required="!groupDiagnostic"
                                                        v-bind="attributes"
                                                        v-on="events"
                                                        />
                                                    </template>
                                                </v-select>
                                                <!-- Diagnosticos filtrados por grupo -->
                                                <v-select v-if="groupDiagnostic.id" placeholder="Busca algún diagnostico..." class="mt-3 col-12 p-0" label="code_name" :options="diagnostics" v-model="diagnosticSelected" @search="filterGroupsDiagnostics" required>
                                                    <template slot="no-options">
                                                        Ningun resultado encontrado...
                                                    </template>
                                                    <template #search="{attributes, events}">
                                                        <input
                                                        class="vs__search"
                                                        :required="!diagnosticSelected"
                                                        v-bind="attributes"
                                                        v-on="events"
                                                        />
                                                    </template>
                                                </v-select>
                                        </div>
                                        <div class="col-6 p-4">
                                            <!-- clasificación del riesgo o peligro -->
                                                <v-select placeholder="Busca alguna clasificación del riesgo o peligro..." class="mt-3 col-12 p-0" label="name" :options="riskClassification" v-model="riskClassificationSelected" @search="filterRiskClassification" :required="true">
                                                    <template slot="no-options">
                                                        Ningun resultado encontrado...
                                                    </template>
                                                    <template #search="{attributes, events}">
                                                        <input
                                                        class="vs__search"
                                                        :required="!riskClassificationSelected"
                                                        v-bind="attributes"
                                                        v-on="events"
                                                        />
                                                    </template>
                                                </v-select>

                                        </div>
                                    </div>
                                </div>
                                <div class="mt-5 d-flex">
                                    <b-button class="btn-create new-responsive" type="submit" variant="primary">{{button1}}
                                    </b-button>
                                     <b-button v-if="button1 == 'Editar'" @click="tabIndex = 1,getCalifications()" class="next ml-4 d-flex align-items-center"  variant="primary">
                                        <p class="mb-0 d-none d-lg-block">Calificación</p>
                                        <span class="icon-arrow-right2 ml-4"></span>
                                     </b-button>
                                </div>
                            </b-form>
                        </b-tab>
                        <!-- Segundo TAB -->
                        <b-tab title="Calificación" @click="tabIndex = 1,getCalifications()" :disabled="diagnosticSelected == ''">
                            <!-- Tabla de califiaciónes anteriores -->

                            <div v-if="allCalifications.items[0]" class="shadow table-diagnostics">
                                <div class="header">
                                    <p class="m-0">Calificaciones</p>
                                </div>
                                <div class="p-3">
                                    <b-table
                                    :items="allCalifications.items"
                                    :fields="allCalifications.fields"
                                    >
                                    <template #cell(file)="row">
                                        <div v-if="row.item.file" class="d-flex justify-content-between">
                                            <a :href="serverPath + '/' + row.item.file" class="d-flex align-items-center" target="blanck">
                                                Ver archivo Adjunto 
                                                <span class="icon-eye ml-3 icon" style="font-size:13px;color:#2E5AAC"></span>
                                            </a>
                                        </div>
                                        <p v-else>---</p>
                                    </template>
                                    <template #cell(date)="row">
                                        <div class="d-flex justify-content-between">
                                            <div>
                                                {{row.item.date.date}}
                                            </div>
                                            <div>
                                                <span class="icon-pencil ml-3 icon" style="font-size:16px;color:#2E5AAC" @click="getCalification(row.item.date.id)"></span>
                                                <span class="icon-bin ml-3 icon" style="font-size:16px;color:#DA1414" @click="confirmDelete('Calificación',row.item.date.id)"> </span>
                                            </div>
                                        </div>
                                    </template>
                                    </b-table>
                                </div>
                                <!-- <div
                                    class="col-12 cont-pagination my-5 d-flex justify-content-center"
                                >
                                    <Pagination
                                    :data="gesHistory"
                                    :limit="10"
                                    @pagination-change-page="getHistoryGes"
                                    ></Pagination>
                                </div> -->
                            </div>
                            <button v-if="!newCalificationForm" @click="newCalification()" class="btn-create new-responsive mt-5">Agregar nueva calificación <span>+</span></button>
                            <b-form v-if="newCalificationForm" class="form" @submit.prevent="secondFormAction()">
                                <div class="shadow col-12 m-0 p-0 mt-5">
                                    <div class="header">
                                        <p class="m-0">Detalle de la calificación</p>
                                    </div>
                                    <div class="col-12 d-flex flex-row m-0">
                                        <div class="col-6 p-4">
                                            <!-- Origen de la calificación -->
                                            <b-form-select v-model="originCalification" :options="originOptions" required></b-form-select>
                                            <!-- fecha del calificación -->
                                                <b-form-datepicker
                                                :date-format-options="{ year: 'numeric', month: 'short', day: '2-digit', weekday: 'short' }"
                                                v-model="calificationDate"
                                                locale="es-CO" required></b-form-datepicker>
                                                <!-- respondable -->
                                                <b-form-select v-model="responableCalification" :options="responsibleOptions" required></b-form-select>
                                                <!-- estado -->
                                                <b-form-select v-model="status" :options="stateOptions" required></b-form-select>
                                                <!-- Observaciones -->
                                                <textarea v-model="observations" type="text" name="" id="" placeholder="Observaciones" rows="4" class="col-12 m-0 mt-4 p-3"></textarea>
                                        </div>
                                        <div class="col-6 p-4">
                                            <div class="col-xs-12 col-md-12 drop-container">
                                                <p>Arrastra el archivo de análisis de puesto de trabajo  o haz clic aquí para buscarlo en tu computador.</p>
                                                <div class="d-flex align-items-md-center flex-md-row flex-sm-column">
                                                        <div class="file-upload-img col-12 text-center">
                                                            <input
                                                            type="file"
                                                            id="fileRating"
                                                            @change="fileRatingSelected()"
                                                            accept=".jpg,.png,.pdf,.jpeg"
                                                            />
                                                            <h3 v-if="fileNameRating !== ''" class="mx-auto">{{fileNameRating}}</h3>
                                                            <span v-else>
                                                            <img class="col-12 mx-auto text-center" src="@/assets/images/settler/uploadFile.jpg" style="max-width:400px;"/>
                                                            </span>
                                                        </div>
                                                </div>
                                            </div>
                                            <div v-if="clasificationFile" class="col-12 d-flex justify-content-between">
                                                <a :href="serverPath + '/' + clasificationFile" class="d-flex align-items-center mt-2 mx-auto" target="blanck">
                                                    Ver archivo Adjunto 
                                                    <span class="icon-eye ml-3 icon" style="font-size:13px;color:#2E5AAC"></span>
                                                </a>
                                            </div>
                                            <p v-else>No existe un archivo cargado previamente</p>
                                        </div>
                                    </div>
                                </div>
                                <div v-if="status == 'Qualified'" class="shadow col-12 m-0 p-0 mt-5">
                                    <div class="header">
                                        <p class="m-0">Detalle de la investigación</p>
                                    </div>
                                    <div class="col-12 d-flex flex-row m-0">
                                        <div class="col-6 p-4">
                                            <b-form-select v-model="investigation" :options="investigationOptions" required></b-form-select>
                                        </div>
                                        <div class="col-6 p-4">
                                            <!-- Observaciones -->
                                            <textarea v-model="investigationObs" type="text" name="" id="" placeholder="Observaciones" rows="4" class="col-12 m-0 mt-2 p-3"></textarea>
                                        </div>
                                    </div>
                                </div>
                                <div class="d-flex align-items-center mt-5">
                                    <b-button class="btn-create new-responsive" type="submit" variant="primary">{{button2}} Calificación</b-button>
                                    <b-button @click="newCalificationForm = false" class="next ml-4 d-flex align-items-center"  variant="primary">
                                                <p class="mb-0 d-none d-lg-block">Cancelar</p>
                                    </b-button>
                                </div>
                            </b-form>
                        </b-tab>
                    </b-tabs>
                </div>
                <Apt @modals="checkMessage()" @delete="confirmDelete" :employee="this.employee" :restartTable="restartTable" />
                <Pcl @modals="checkMessage()" @delete="confirmDelete" :employee="this.employee" :restartTable="restartTable" />
            </div>
        </div>
        <!------------------------ MODALES -->

        <b-modal id="modal-confirm" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center text-center">
                <img class="col-3 my-4" src="@/assets/images/icons/warning.svg" />
                <h1>Eliminar {{type}}</h1>
                <p class="my-3">¿Estás seguro de eliminar el {{type}} de la base de datos?</p>
                <button class="mt-4 col-6 btn btn-danger" @click="deleteItem()" >Sí, Eliminar</button>
                <button class="mb-3 col-6 btn" @click="$bvModal.hide('modal-confirm')">Cancelar</button>
            </div>
        </b-modal>

        <!-- 3 MODAL CREACIÓN LINEA DE NEGOCIO -- EXITOSO  -->

         <b-modal v-if="message.message" id="modal-success" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-success')">Entendido</button>
            </div>
        </b-modal>

        <!-- 3 MODAL FALLO DE OPERACIÓN -- FALLIDO -->

        <b-modal v-if="error.message" id="modal-fail" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/close.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
                <p class="pt-5">{{error.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-danger" @click="$bvModal.hide('modal-fail')">Entendido</button>
            </div>
        </b-modal>
</div>
</template>

<script>
import { mapState,mapActions } from "vuex";
import WorkerInfo from "../../components/healthTracker/workerInfo.vue";
import serverConfig from "./../../services/config";
import Apt from "./modulsFormDiagnostics/apt.vue";
import Pcl from "./modulsFormDiagnostics/pcl.vue";
import Pagination from "laravel-vue-pagination";
export default {
    name: "diagnosticsForm",
    components: {
        WorkerInfo,
        Pagination,
        Apt,
        Pcl
    },
    data() {
        return {
            serverPath: serverConfig.permisosURL,
            employee:{},
            allDiagnostics:{
                fields:[],
                items:[]
            },
            allCalifications:{
                fields:[],
                items:[]
            },
            allPCLs:{
                fields:[],
                items:[]
            },
            tabIndex:0,
            originOptions:[
                {value:null,text:'Selecciona un Origen', disabled: true },
                {value:'occupational',text:'Laboral'},
                {value:'regular',text:'Común'},
            ],
            responsibleOptions:[{value:null,text:'Selecciona un Responsable', disabled: true }],
            // Responsables dividos para los PCL
            responsibleOptionsPCL:[{value:null,text:'Selecciona un responsable', disabled: true }],
            compensationResOptionsPCL:[{value:null,text:'Selecciona un responsable de la compensación', disabled: true }],
            stateOptions:[
                {value:null,text:'Selecciona el estado', disabled: true },
                {value:'Qualified',text:'Calificada / En firme'},
                {value:'controversy',text:'Controversia'},
                {value:'study',text:'En estudio'},
            ],
            investigationOptions:[
                {value:null,text:'¿La Enfermedad se encuentra investigada?', disabled: true },
                {value:true,text:'Si'},
                {value:false,text:'No'},
            ],
            compensationOptions:[
                {value:null,text:'¿Ya fue compensada?', disabled: true },
                {value:true,text:'Si'},
                {value:false,text:'No'},
            ],
            newDiagnosticForm:false,
            // Valores del fomulario de creación
            originSelected:null,
            groupDiagnostic:'',
            diagnosticSelected:'',
            riskClassificationSelected:'',
            button1:'',
            // Valores de formulario de Calificación
            newCalificationForm:false,
            calificationDate:'',
            originCalification:null,
            responableCalification:null,
            idDiagnostic:'',
            observations:'',
            status:null,
            investigation:null,
            investigationObs:'',
            fileNameRating:'',
            button2:'',
            clasificationFile:'',
            // Valores de formulario PCL
            newPCLForm:false,
            fileNamePCL:'',
            pclDate:'',
            compensation:null,
            responablePCL:null,
            compensationResPCL:null,
            button4:'',
            // Valores Modal
            type:'',
            deleteType:'',
            idDelete:'',
            restartTable:false
        }
    },
    computed: {
        ...mapState("modOhAnalyst", [
            "loading",
            "loadingDiagnostics",
            "employeeInfo",
            "employeesBySearch",
            "groupsDiagnostics",
            "diagnostics",
            "riskClassification",
        ]),
        ...mapState("modDiagnostics", [
            "loadingFD2",
            "tableDiagnostics",
            "list",
            "idNewDiagnostic",
            "diagnostic",
            "tableCalifications",
            "message",
            "error",
            "calification",
            "tablePCLs",
            "pcl",
            "newDiagnosticFromOtherComponent"
        ]),
  },
  beforeMount() {
      if(this.newDiagnosticFromOtherComponent){
          this.actGetEmployeeInfoLocal()
          this.employee = this.employeeInfo.data.employee
          let data = {
              id:this.employee.id,
              page:1
          }
          this.actGetAllDiagnostics(data).then(()=> {
                this.buildTableDiagnostics()
                this.newDiagnostic()
                this.actNewDiagnosticFromOtherComponent(false)
          })
      }
        let data = {
            search:''
        }
        this.actGetEmployeesBySearch(data)
  },
    methods: {
        ...mapActions("modOhAnalyst", [
            'actGetEmployeeInfo',
            'actGetEmployeesBySearch',
            'actGetGroupsDiagnostics',
            'actGetDiagnostics',
            'actGetRiskClassification',
            'actGetListsAbsenteeism',
            'actGetEmployeeInfoLocal'
        ]),
        ...mapActions("modDiagnostics", [
            'actGetAllDiagnostics',
            'actSaveNewDiagnostic',
            'actGetListsForDiagnostics',
            'actGetDiagnostic',
            'actSaveNewCalification',
            'actGetListCalification',
            'actDeleteDiagnostic',
            'actGetCalification',
            'actEditDiagnostic',
            'actEditCalification',
            'actDeleteCalification',
            'actSaveNewPCL',
            'actGetListPCL',
            'actGetPCL',
            'actEditPCL',
            'actDeletePCL',
            'actNewDiagnosticFromOtherComponent'
        ]),

        filterEmployees(search,loading){
            loading(true)
            let data = {
                search: search,
            }
            this.actGetEmployeesBySearch(data).then(() => loading(false))

        },
        searchInfoEmployee(id){
            this.actGetEmployeeInfo(id).then(()=>{
                let data = {
                    id:id,
                    page:1
                }
                this.actGetAllDiagnostics(data).then(()=> {
                this.newDiagnosticForm = false
                this.buildTableDiagnostics()
                })
            })
        },
        getResponsibles(){
            this.responsibleOptions = [{value:null,text:'Selecciona un Responsable', disabled: true }],
            this.responsibleOptionsPCL = [{value:null,text:'Selecciona un responsable', disabled: true }],
            this.compensationResOptionsPCL = [{value:null,text:'Selecciona un responsable de la compensación', disabled: true }],
            this.actGetListsForDiagnostics().then(() => {
                this.list.entity_responsible_diagnosis.forEach(x => {
                    this.responsibleOptions.push({
                        value:x.id,
                        text:x.name
                    })
                })
            })
        },
        buildTableDiagnostics(){
          this.allDiagnostics.items = [];
          this.allDiagnostics.fields = [
              {
                key:'diagnostic',
                label: 'Diagnóstico',
              }
          ];
          this.tableDiagnostics.data.forEach((x) => {
                let diagnostic = {
                    diagnostic: x.diagnosis,
                    id: x.id,
                }
                this.allDiagnostics.items.push({
                diagnostic:diagnostic
                })
           })
        },
        cellSelected(row){
            this.tabIndex = 0
           this.getDiagnostic(row[0].diagnostic.id)
        },
        newDiagnostic(){
            this.tabIndex = 0
            this.newDiagnosticForm = true
            this.newCalificationForm = true
            this.button1 = 'Siguiente -->'
            this.groupDiagnostic = ''
            this.diagnosticSelected = ''
            this.riskClassificationSelected = ''
            this.allCalifications={
                fields:[],
                items:[]
            },
            this.getResponsibles()
            this.actGetRiskClassification()
            this.actGetGroupsDiagnostics()
        },

        // Funciones del formulario

        filterGroupsDiagnostics(search,loading){
        loading(true)
        this.actGetGroupsDiagnostics(search).then(()=> loading(false))
        },
        filterRiskClassification(search,loading){
            loading(true)
            this.actGetRiskClassification(search).then(()=> loading(false))
        },
        filterDiagnosticsByGroup(){
            let search = {
                group:this.groupDiagnostic.id
            }
            this.actGetDiagnostics(search)
        },
        filterDiagnostics(name,loading){
            loading(true)
            let search = {
                    search:name
                }
            this.actGetDiagnostics(search).then(() => { loading(false) })
        },

        // Edita el Diagnostico
        getDiagnostic(id){
            this.getResponsibles()
            this.actGetDiagnostic(id).then(() => {
               this.button1 = 'Editar Caracterización'
               this.idDiagnostic = this.diagnostic.id
               this.newDiagnosticForm = true
                this.actGetRiskClassification(this.diagnostic.risk_classification_name).then(()=>{
                    this.riskClassificationSelected = this.riskClassification[0]
                })
                 this.actGetGroupsDiagnostics(this.diagnostic.group_diagnosis_name).then(() => {
                    this.groupDiagnostic = this.groupsDiagnostics[0]
                })
                let search = {
                    search:this.diagnostic.diagnosis_cie_name
                }
                this.actGetDiagnostics(search).then(()=> {
                    this.diagnosticSelected = this.diagnostics[0]
                })
                this.responsibleOptions.forEach(x=> {
                    if(x.text == this.diagnostic.entity_responsible_diagnosis_name){
                        this.responable = x.value
                    }
                })
            })
        },
        //Modal de confirmación

        confirmDelete(x,y){
            this.type = x
            this.idDelete = y
            this.$root.$emit('bv::show::modal','modal-confirm')
        },

        //Eliminar Item

        deleteItem(){
            switch (this.type) {
                case 'Diagnóstico':
                       this.deleteDiagnostic()
                    break;
                case 'Calificación':
                        this.deleteCalification()
                    break;
                case 'APT':
                        this.restartTable == false? this.restartTable = true:this.restartTable = false
                    break;
                case 'PCL':
                        this.deletePCL()
                    break;

                default:
                    break;
            }
        },

        // Elimina el Diagnostico

        deleteDiagnostic(){
            this.actDeleteDiagnostic(this.idDelete).then(()=> {
                this.checkMessage()
                this.newDiagnostic()
                let data = {
                    id:this.employee.id,
                    page:1
                }
               this.actGetAllDiagnostics(data).then(()=> {
                    this.buildTableDiagnostics()
                })
            })
        },

        // Guarda el Diagnostico

        saveDiagnostic(){
            let data = {
                "core_employee_id": this.employee.id,
                "risk_classification_id": this.riskClassificationSelected.id,
                "diagnosis_cie_id": this.diagnosticSelected.id,
            }
            this.actSaveNewDiagnostic(data).then(() => {
                this.idDiagnostic = this.idNewDiagnostic
                this.saveCalification()
                this.checkMessage()
                let data = {
                    id:this.employee.id,
                    page:1
                }
                this.actGetAllDiagnostics(data).then(()=> {
                    this.buildTableDiagnostics()
                    this.tabIndex = 1
                    this.getCalifications()
                })
            })
        },

        firstFormAction(){
            if(this.button1 == 'Editar'){
                this.editDiagnostic()
                return
            }else{
                this.idDiagnostic = ''
                this.tabIndex = 1
                this.button2 = 'Nueva Caracterización /'
            }
        },

        // Edita el Diagnostico

        editDiagnostic(){
            let data = {
                "id":this.idDiagnostic,
                "core_employee_id": this.employee.id,
                "risk_classification_id": this.riskClassificationSelected.id,
                "diagnosis_cie_id": this.diagnosticSelected.id,
            }
            this.actEditDiagnostic(data).then(() => {
                let data = {
                    id:this.employee.id,
                    page:1
                }
                this.actGetAllDiagnostics(data).then(()=> {
                    this.checkMessage()
                    this.buildTableDiagnostics()
                    this.tabIndex = 1
                    this.getCalifications()
                })
            })
        },

        //paginacion de la table de diagnosticos

        getHistoryTableDiagnostics(page = 1){
            let data = {
                    id:this.employee.id,
                    page:page
                }
                this.actGetAllDiagnostics(data).then(()=> {
                    this.buildTableDiagnostics()
                })
        },

        // Nueva Calificación

        newCalification(){
            this.button2 = 'Guardar Nueva'
            this.newCalificationForm = true
            this.originCalification = null
            this.responableCalification = null
            this.status = null
            this.calificationDate = ''
            this.fileNameRating = ''
            this.clasificationFile = ''
        },

        fileRatingSelected(){
            const name = document.querySelector('#fileRating')
            this.fileNameRating = name.files[0].name
        },

        // Guarda una calificación

        saveCalification(){
            var formData = new FormData()
            let fileSelected = document.querySelector("#fileRating");
            formData.append('ht_disease_detail_id',this.idDiagnostic);
            formData.append('entity_responsible_diagnosis_id',this.responableCalification);
            formData.append('origin_code',this.originCalification);
            formData.append('status',this.status);
            formData.append('date',this.calificationDate);
            formData.append('observations',this.observations);
            formData.append('file',(fileSelected.files[0]? fileSelected.files[0] : null));
            formData.append('status_investigation',this.investigation);
            formData.append('observations_investigation',this.investigationObs);
            this.actSaveNewCalification(formData).then(() => {
                this.checkMessage()
                this.getCalifications()
                this.newCalification()
            })
        },

        // Trae todas las calificaciones de un diagnostico

        getCalifications(){
            this.newCalificationForm = false
            this.getResponsibles()
            this.actGetListCalification(this.idDiagnostic).then(() => {
                this.allCalifications.items = [];
                this.allCalifications.fields = [
                    {
                        key: 'origin',
                        label: 'Origen'
                    },
                    {
                        key:'responsable',
                        label: 'Ente Responsable',
                    },
                    {
                        key:'file',
                        label: 'Archivo',
                    },
                    {
                        key: 'date',
                        label:'Fecha de calificación'
                    }
                ];
                this.tableCalifications.data.forEach((x) => {
                        let responsibleName = ''
                        let origiName = ''
                        this.responsibleOptions.forEach(y => {
                            if(x.entity_responsible_diagnosis_id == y.value){
                                responsibleName = y.text
                            }
                        })
                        this.originOptions.forEach(y => {
                            if(x.origin_code == y.value){
                                origiName = y.text
                            }
                        })
                        let calification = {
                            date: x.date,
                            id: x.id,
                        }
                        this.allCalifications.items.push({
                            origin: origiName,
                            responsable:responsibleName,
                            date:calification,
                            file:(x.file == 'null'?null: x.file)
                        })
                })
            })
        },

        // Trae la calificación

        getCalification(id){
            this.actGetCalification(id).then(() => {
                this.newCalificationForm = true
                this.button2 = 'Editar'
                this.originCalification = this.calification.origin_code
               this.calificationDate = this.calification.date
               this.status = this.calification.status
               this.observations = this.calification.observations
               if(this.status == 'Qualified'){
                 this.investigation = (this.calification.disease_investigated == 0?true:false)
                this.investigationObs = this.calification.observations_investigation  
               }
               this.clasificationFile =(this.calification.file == 'null'? null : this.calification.file)
               this.responsibleOptions.forEach(x=> {
                    if(x.value == this.calification.entity_responsible_diagnosis_id){
                        this.responableCalification = x.value
                    }
                })

            })
        },

        secondFormAction(){
            if(this.button2 == 'Editar'){
                this.editCalification()
                return
            }else if(this.button2 == 'Guardar Nueva'){
                this.saveCalification()
            }else{
                this.saveDiagnostic()
            }
        },

        // Edita la Calificación

        editCalification(){
            var formData = new FormData()
            let fileSelected = document.querySelector("#fileRating");
            formData.append('_method','PUT');
            formData.append('id',this.calification.id);
            formData.append('ht_disease_detail_id',this.idDiagnostic);
            formData.append('entity_responsible_diagnosis_id',this.responableCalification);
            formData.append('origin_code',this.originCalification);
            formData.append('status',this.status);
            formData.append('date',this.calificationDate);
            formData.append('observations',this.observations);
            if(fileSelected.files[0]){
                formData.append('file',fileSelected.files[0]);
            }
            formData.append('status_investigation',this.investigation);
            formData.append('observations_investigation',this.investigationObs);
            this.actEditCalification(formData).then(() => {
                this.checkMessage()
                this.getCalifications()
            })
        },

        deleteCalification(){
            this.actDeleteCalification(this.idDelete).then(() => {
                this.checkMessage()
                this.getCalifications()
            })
        },

        // ++++++++PCL

        fourthFormAction(){
            if(this.button4 == 'Editar'){
                this.editPCL()
                return
            }else{
                this.savePCL()
            }
        },

        // Nuevo PCL

        newPCL(){
            this.button4 = 'Guardar Nuevo'
            this.newPCLForm = true
            this.pclDate = ''
            this.fileNamePCL = ''
            this.compensation= null
            this.responablePCL= null
            this.compensationResPCL= null
        },

        //Cambio de nombre archivo

        filePCLSelected(){
            const name = document.querySelector('#filePCL')
            this.fileNamePCL = name.files[0].name
        },

        // Guardar PCL

        savePCL(){
            var formData = new FormData()
            let fileSelected = ''
            fileSelected = document.querySelector("#filePCL");
            formData.append('ht_disease_detail_id',this.idDiagnostic);
            formData.append('entity_responsible_diagnosis_id',this.responablePCL);
            formData.append('was_compensated',this.compensation);
            formData.append('entity_responsible_compensated_id',this.compensationResPCL);
            formData.append('date',this.pclDate);
            formData.append('file',(fileSelected.files[0]? fileSelected.files[0] : null));
            this.actSaveNewPCL(formData).then(() => {
                this.checkMessage()
                this.getPCLs()
            })
        },

        // Trae PCL

        getPCL(id){
            this.actGetPCL(id).then(() => {
            this.newPCLForm = true
            this.button4 = 'Editar'
            this.pclDate = this.pcl.date
            this.compensation = (this.pcl.was_compensated == 0?false:true)
            this.responsibleOptions.forEach(x=> {
                if(x.value == this.pcl.entity_responsible_diagnosis_id){
                    this.responablePCL = x.value
                }
            })
            this.compensationResOptionsPCL.forEach(x=> {
                if(x.value == this.pcl.entity_responsible_compensated_id){
                    this.compensationResPCL = x.value
                }
            })

            })
        },

        // Editar PCL

        editPCL(){
            var formData = new FormData();
            let fileSelected = ''
            fileSelected = document.querySelector("#filePCL");
            formData.append('_method','PUT');
            formData.append('id',this.pcl.id);
            formData.append('ht_disease_detail_id',this.idDiagnostic);
            formData.append('entity_responsible_diagnosis_id',this.responablePCL);
            formData.append('was_compensated',this.compensation);
            formData.append('entity_responsible_compensated_id',this.compensationResPCL);
            formData.append('date',this.pclDate);
            formData.append('file',(fileSelected.files[0]? fileSelected.files[0] : null));
            this.actEditPCL(formData).then(() => {
                this.checkMessage()
                this.getPCLs()
                this.newPCL()
            })
        },

        // Elimina el Diagnostico

        deletePCL(){
            this.actDeletePCL(this.idDelete).then(()=> {
               this.getPCLs()
               this.checkMessage()
            })
        },

        checkMessage(){
            if(this.error.message){
                    this.$root.$emit('bv::hide::modal','modal-confirm')
                    this.$root.$emit('bv::show::modal','modal-fail')
                }else{
                    this.$root.$emit('bv::hide::modal','modal-confirm')
                    this.$root.$emit('bv::show::modal','modal-success')
                }
        },

        // Trae todos los PCLs de un diagnostico

        getPCLs(){
            this.tabIndex = 3
            this.actGetListPCL(this.idDiagnostic).then(() => {
                this.allPCLs.items = [];
                this.allPCLs.fields = [
                    {
                        key:'responsable',
                        label: 'Ente Responsable',
                    },
                    {
                        key:'responsableC',
                        label: 'Responsable de la compensación',
                    },
                    {
                        key: 'file',
                        label: 'Archivo'
                    },
                    {
                        key: 'date',
                        label:'Fecha de calificación'
                    }
                ];
                this.tablePCLs.data.forEach((x) => {
                        let responsibleName = ''
                        let responsibleNameC = ''
                        this.responsibleOptions.forEach(y => {
                            if(x.entity_responsible_diagnosis_id == y.value){
                                responsibleName = y.text
                            }
                            if(x.entity_responsible_compensated_id == y.value){
                                responsibleNameC = y.text
                            }
                        })
                        let calification = {
                            date: x.date,
                            id: x.id,
                        }
                        this.allPCLs.items.push({
                            responsable:responsibleName,
                            responsableC:responsibleNameC,
                            file:(x.file == null? '---':x.file),
                            date:calification
                        })
                })
            })
        },

    }
}
</script>

<style lang="scss">
#diagnosticsForm{
    .drop-container{
        h3{
        color: #1C3A4E;
        font-size: 20px;
        font-weight: 600;
        }
    }
    .file-upload-img {
        height: 200px;
        border-radius: 15px;
        text-align: center;
        display: flex;
        align-items: center;
        border: 2px #0C9E42 dashed;
        margin-bottom: 15px;
        box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);

            input[type="file"] {
            opacity: 0;
            filter: alpha(opacity=0);
            display: block;
            position: absolute;
            cursor: pointer;
            z-index: 1;
            height: 150px;
            }

            span p{
                height: 150px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
    }
    .icon{
        cursor: pointer;
        z-index: 2;
    }
    .next{
        background-color: white;
        border:none;
        color:#269887;
    }
        .choose{
            color:#454545;
            font-family: Open Sans;
            font-style: italic;
            font-weight: normal;
            font-size: 13px;
        }
        .vs__dropdown-toggle{
                font-size: 15px;
                height: 50px;
                border-radius: 10px;
                input{
                    margin-top:0px
                }
            }
        .form{
            select.custom-select, input{
                padding: 10px 10px;
                font-size: 15px;
                height: 50px;
                border-radius: 10px;
                margin-top:10px
            }
            .vs__dropdown-toggle{
                input{
                    margin-top:0px
                }
            }
            .b-form-datepicker, textarea{
                padding: 5px 5px;
                font-size: 15px;
                border-radius: 10px;
                border: #AAAAAA 1px solid;
                margin-top:10px;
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
        }
    .nav-tabs{
        a{
            color:black;
            padding: 5px 15px;
        }
        a.active {
            background: rgba(38, 152, 135, 0.06);
            border-radius: 4px;
            border: 0;
            border-bottom: solid 3px;
            border-color: #269887;
        }
            font-family: Open Sans;
    }
    .btn-create{
        padding: 12px;
        border-radius: 20px;
        background-color: #269887;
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
        background-color: #27a391;
        box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.4);
    }
    .header{
        background-color: #F5F5F5;
        font-size: 15px;
        font-weight: 800;
        padding: 10px;
        margin: 0;
        font-family: Open Sans;
    }
    .table-diagnostics {
    font-family: Open Sans;
    font-size: 14px;
    font-style: normal;
    text-align: left;
    font-weight: 100;
    thead {
      background-color: #eef2fa;
      border-radius: 10px;
      border: none;
      th {
        border: none;

      }
    }
    tbody{
        background-color: white;
        tr{
        border:none;
        font-size: 13px;
      }
    }
    .theading {
      padding: 15px 15px;
    }
  }
}
</style>