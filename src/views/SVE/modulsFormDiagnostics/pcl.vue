<template>
  <div id="diagnosticsForm">
      <hr  class="my-5">
                        <div>
                            <!-- Tabla de PCLs -->

                             <h2 class="my-5 ">
                                <img class="centerImg1" src="@/assets/images/icons/notepad-green.svg" width="30px">
                                PCLs
                            </h2>

                            <div v-if="allPCLs.items[0]" class="shadow table-diagnostics">
                                <div class="header">
                                    <p class="m-0">PCL</p>
                                </div>
                                <div class="p-3">
                                    <b-table
                                    :items="allPCLs.items"
                                    :fields="allPCLs.fields"
                                    >
                                    <template #cell(file)="row">
                                        <div v-if="row.item.file" class="d-flex justify-content-between">
                                            <a :href="serverPath + '/' + row.item.file" class="d-flex align-items-center">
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
                                                <span class="icon-pencil ml-3 icon" style="font-size:16px;color:#2E5AAC" @click="getPCL(row.item.date.id)"></span>
                                                <span class="icon-bin ml-3 icon" style="font-size:16px;color:#DA1414" @click="confirmDelete('PCL',row.item.date.id)"> </span>
                                            </div>
                                        </div>
                                    </template>
                                    </b-table>
                                </div>
                                <div
                                    class="col-12 cont-pagination my-5 d-flex justify-content-center"
                                >
                                    <Pagination
                                    :data="tablePCLs"
                                    :limit="10"
                                    @pagination-change-page="getHistoryGes"
                                    ></Pagination>
                                </div>
                            </div> 
                            <button v-if="!newPCLForm" @click="newPCL()" class="btn-create new-responsive mt-5">Agregar nuevo PCL <span>+</span></button>
                            <b-form v-if="newPCLForm" class="form" @submit.prevent="fourthFormAction()">
                                <div class="shadow col-12 m-0 p-0 mt-5">
                                    <div class="header">
                                        <p class="m-0">Detallle del Analisis del Puesto de Trabajo</p>
                                    </div>
                                    <div class="col-12 d-flex flex-row m-0">
                                        <div class="col-6 p-4">
                                            <!-- enfermedad del trabajador con calificación en firme -->
                                            <b-form-select v-if="employeeDiseases[0]" v-model="disease" :options="diseasesOptions" required></b-form-select>

                                            <b-alert v-else variant="danger" show>No hay ninguna enfermedad en firme para poder generar un PCL al trabajador</b-alert>

                                            <!-- Porcentaje de avance -->

                                            <div class="row mx-1 my-2">
                                                <p class="m-0" style="font-size:12px;color:gray;">Porcentaje del PCLs</p>
                                                <div class="col-10 p-0 pr-2 mt-2">
                                                    <b-progress  height="40px" :value="range" :max="100" variant="success" show-progress animated></b-progress>
                                                </div>
                                                <b-form-input class="col-2 text-center m-0" type="number" max="100" v-model="range"></b-form-input>
                                            </div>
                                            
                                            <!-- fecha del calificación -->
                                                <b-form-datepicker
                                                :date-format-options="{ year: 'numeric', month: 'short', day: '2-digit', weekday: 'short' }"
                                                v-model="pclDate"
                                                locale="es-CO" required></b-form-datepicker>
                                                <!--Ente respondable -->
                                            <b-form-select v-model="responablePCL" :options="responsibleOptionsPCL" required></b-form-select>
                                            <!--¿Ya fue compensada? -->
                                            <b-form-select v-model="compensation" :options="compensationOptions" required></b-form-select>
                                            <!--Ente responsable de compensarla -->
                                            <b-form-select v-model="compensationResPCL" :options="compensationResOptionsPCL" required></b-form-select>
                                        </div>
                                        <div class="col-6 p-4">
                                            <div class="col-xs-12 col-md-12 drop-container">
                                                <p>Arrastra el archivo de Soporte de perdida de capacidad laboral o haz clic para buscarlo en tu computador.</p>
                                                <div class="d-flex align-items-md-center flex-md-row flex-sm-column">
                                                        <div class="file-upload-img col-12">
                                                            <input
                                                            type="file"
                                                            id="filePCL"
                                                            @change="filePCLSelected()"
                                                            accept=".jpg,.png,.pdf,.jpeg"
                                                            />
                                                            <h3 v-if="fileNamePCL !== ''" class="mx-auto">{{fileNamePCL}}</h3>
                                                            <span v-else>
                                                            <img style="max-width: 500px;" class="col-12" src="@/assets/images/settler/uploadFile.jpg" />
                                                            </span>
                                                        </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <b-button v-if="employeeDiseases[0]" class="btn-create new-responsive mt-5" type="submit" variant="primary">{{button4}} PCL</b-button>
                            </b-form>
                        </div>
</div>
</template>

<script>
import { mapState,mapActions } from "vuex";
import serverConfig from "../../../services/config";
import Pagination from "laravel-vue-pagination";
export default {
    name: "diagnosticsForm",
    components: {
        Pagination,
    },
    props: {
        employee:{},
        restartTable:Boolean
    },
    watch:{
        restartTable: function() {
            this.deletePCL()
        }
    },
    data() {
        return {
            serverPath: serverConfig.permisosURL,
            allPCLs:{
                fields:[],
                items:[]
            },
            responsibleOptions:[{value:null,text:'Selecciona un Solicitante', disabled: true }],
            // Responsables dividos para los PCL
            responsibleOptionsPCL:[{value:null,text:'Selecciona un responsable', disabled: true }],
            // Enfermedades del empleado
            diseasesOptions:[{value:null,text:'Selecciona una Enfermedad', disabled: true }],
            compensationResOptionsPCL:[{value:null,text:'Selecciona un responsable de la compensación', disabled: true }],
            compensationOptions:[
                {value:null,text:'¿Ya fue compensada?', disabled: true },
                {value:true,text:'Si'},
                {value:false,text:'No'},
            ],
            // Valores de formulario PCL
            disease:null,
            newPCLForm:false,
            fileNamePCL:'',
            pclDate:'',
            compensation:null,
            percentage:0,
            responablePCL:null,
            compensationResPCL:null,
            button4:'',
        }
    },
    computed: {
        ...mapState("modDiagnostics", [
            "loadingFD2",
            "list",
            "message",
            "error",
            "tablePCLs",
            "pcl",
            "employeeDiseases"
        ]),
  },
  beforeMount() {
      this.getPCLs()
      this.getDiseases()
  },
    methods: {
        ...mapActions("modDiagnostics", [
            'actSaveNewPCL',
            'actGetListPCL',
            'actGetPCL',
            'actEditPCL',
            'actDeletePCL',
            'actGetListDiseases'
        ]),

        getDiseases(){
            this.actGetListDiseases(this.employee.id).then(() => {
                if(this.employeeDiseases[0]){
                    this.employeeDiseases.map(x => {
                        this.diseasesOptions.push({
                            value:x.id,
                            text:x.name
                        })                       
                    })
                }
            })
        },

        getResponsibles(){
            this.responsibleOptionsPCL = [{value:null,text:'Selecciona un responsable', disabled: true }],
            this.compensationResOptionsPCL = [{value:null,text:'Selecciona un responsable de la compensación', disabled: true }],
                this.list.entity_responsible_diagnosis.forEach(x => {
                    if(x.name == 'ARL' || x.name == 'Fondo de pensiones'){
                        this.compensationResOptionsPCL.push({
                        value:x.id,
                        text:x.name
                        })
                    }else{
                        this.responsibleOptionsPCL.push({
                        value:x.id,
                        text:x.name
                        })
                    }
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
           this.getDiagnostic(row[0].diagnostic.id)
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
            this.getResponsibles()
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
            formData.append('diagnosis_ids',this.disease);
            formData.append('core_employee_id',this.employee.id);
            formData.append('percentage',this.percentage);
            formData.append('entity_responsible_diagnosis_id',this.responablePCL);
            formData.append('was_compensated',this.compensation);
            formData.append('entity_responsible_compensated_id',this.compensationResPCL);
            formData.append('date',this.pclDate);
            formData.append('file',(fileSelected.files[0]? fileSelected.files[0] : null));
            this.actSaveNewPCL(formData).then(() => {
                this.$emit('modals')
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
            this.actGetListPCL(this.employee.id).then(() => {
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