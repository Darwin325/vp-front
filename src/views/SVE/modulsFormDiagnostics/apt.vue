<template>
  <div id="apt">
                <hr  class="my-5">
                
                <div>
                    <!-- Tabla de APTs -->

                        <h2 class="my-5 ">
                            <img class="centerImg1" src="@/assets/images/icons/notepad-green.svg" width="30px">
                            APTs
                        </h2>
                        
                        <div class="mt-5" v-if="loadingAPT2" id="loader"></div>

                        <div v-if="allAPTs.items[0] && !loadingAPT2" class="shadow table-diagnostics">
                            <div class="header">
                                <p class="m-0">APT</p>
                            </div>
                            <div class="p-3">
                                <b-table
                                :items="allAPTs.items"
                                :fields="allAPTs.fields"
                                ref="selectableTable"
                                @row-selected="cellSelected"
                                select-mode='single'
                                selectable
                                >
                                <template #cell(fileS)="row">
                                        <div v-if="row.item.fileS" class="d-flex justify-content-between">
                                            <a :href="serverPath + '/' + row.item.fileS" class="d-flex align-items-center" target="blanck">
                                                Ver archivo Adjunto 
                                                <span class="icon-eye ml-3 icon" style="font-size:13px;color:#2E5AAC"></span>
                                            </a>
                                        </div>
                                        <p v-else>---</p>
                                </template>
                                <template #cell(fileApt)="row">
                                        <div v-if="row.item.fileApt" class="d-flex justify-content-between">
                                            <a :href="serverPath + '/' + row.item.fileApt" class="d-flex align-items-center" target="blanck">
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
                                            <span class="icon-bin ml-3 icon" style="font-size:16px;color:#DA1414" @click="deleteModal(row.item.date.id)"> </span>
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
                        <p v-else>No hay APTs registrados</p>
                        <button v-if="!newAPTForm" @click="newAPT()" class="btn-create new-responsive mt-5">Agregar nuevo APT <span>+</span></button>
                        <div class="mt-5" v-if="loadingAPT" id="loader"></div>
                        <b-form v-if="newAPTForm && !loadingAPT" class="form" @submit.prevent="thirdFormAction()">
                            <div class="shadow col-12 m-0 p-0 mt-5">
                                <div class="header">
                                    <p class="m-0">Detallle del Analisis del Puesto de Trabajo</p>
                                </div>
                                <div class="col-12 d-flex flex-row m-0">
                                    <div class="col-6 p-4">
                                        <!-- fecha del calificación -->
                                            <b-form-datepicker
                                            :date-format-options="{ year: 'numeric', month: 'short', day: '2-digit', weekday: 'short' }"
                                            v-model="aptDate"
                                            locale="es-CO" required></b-form-datepicker>
                                            <!-- respondable -->
                                        <b-form-select v-model="responableAPT" :options="responsibleOptions" required></b-form-select>
                                        <b-form-select v-model="aptType" :options="aptOptions" required></b-form-select>
                                    </div> 
                                    <div class="col-6 p-4">
                                        <div class="col-xs-12 col-md-12 drop-container">
                                            <p>Arrastra el archivo de <b>Solicitud de análisis de puesto de trabajo</b></p>
                                            <div class="d-flex align-items-md-center flex-md-row flex-sm-column">
                                                    <div class="file-upload-img col-12">
                                                        <input
                                                        type="file"
                                                        id="solicitationFileAPT"
                                                        @change="fileAPTSelectedSolicitation()"
                                                        accept=".jpg,.png,.pdf,.jpeg"
                                                        required
                                                        />
                                                        <h3 v-if="fileNameAPTSolicitation !== ''" class="mx-auto">{{fileNameAPTSolicitation}}</h3>
                                                        <span v-else class="text-center col-12 p-0 m-0" style="color:#a5a5a5">
                                                            <span class="icon-upload3" style="font-size:20px"></span>
                                                            <h5>Arrastra el archivo o haz clic <b>clic aquí</b> para buscarlo en tu computador</h5>
                                                        </span>
                                                    </div>
                                            </div>
                                        </div>
                                        <div class="col-xs-12 col-md-12 drop-container">
                                            <p>Arrastra el archivo de <b>Análisis de puesto de trabajo</b></p>
                                            <div class="d-flex align-items-md-center flex-md-row flex-sm-column">
                                                    <div class="file-upload-img col-12">
                                                        <input
                                                        type="file"
                                                        id="fileAPT"
                                                        @change="fileAPTSelected()"
                                                        accept=".jpg,.png,.pdf,.jpeg"
                                                        />
                                                        <h3 v-if="fileNameAPT !== ''" class="mx-auto">{{fileNameAPT}}</h3>
                                                        <span v-else class="text-center col-12 p-0 m-0" style="color:#a5a5a5">
                                                            <span class="icon-upload3" style="font-size:20px"></span>
                                                            <h5>Arrastra el archivo o haz <b>clic aquí</b> para buscarlo en tu computador</h5>
                                                        </span>
                                                    </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="d-flex align-items-center mt-5">
                                <b-button class="btn-create new-responsive" type="submit" variant="primary">{{button}} APT</b-button>
                                <b-button @click="cancell()" class="next ml-4 d-flex align-items-center"  variant="primary">
                                            <p class="mb-0 d-none d-lg-block">Cancelar</p>
                                </b-button>
                            </div>

                        </b-form>
                </div>
</div>
</template>

<script>
import { mapState,mapActions } from "vuex";
import serverConfig from "../../../services/config";
export default {
    name: "apt",
    props: {
        employee:{},
        restartTable:Boolean
    },
    data() {
        return {
            serverPath: serverConfig.permisosURL,
            allAPTs:{
                fields:[],
                items:[]
            },
            responsibleOptions:[{value:null,text:'Selecciona un Solicitante', disabled: true }],
            aptOptions:[
                {value:null,text:'Selecciona un tipo de Apt', disabled: true },
                {value:'biomechanical',text:'Biomecánico'},
                {value:'psychosocial',text:'Psicosocial'},
            ],
            // Valores de formulario APT
            newAPTForm:false,
            fileNameAPT:'',
            fileNameAPTSolicitation:'',
            aptDate:'',
            responableAPT:null,
            aptType:null,
            button:'',
            idDelete:''
        }
    },
    computed: {
        ...mapState("modDiagnostics", [
            "list",
            "idNewDiagnostic",
            "tableAPTs",
            "apt",
            "loadingAPT",
            "loadingAPT2"
        ]),
    },
    watch:{
        restartTable: function() {
            this.deleteAPT()
        }
    },
    beforeMount() {
            this.getAPTs()
    },
    methods: {
        ...mapActions("modDiagnostics", [
            'actSaveNewAPT',
            'actGetListAPT',
            'actGetAPT',
            'actEditAPT',
            'actDeleteAPT',
            'actGetListsForDiagnostics'
        ]),
        getResponsibles(){
            this.responsibleOptions = [{value:null,text:'Selecciona un Solicitante', disabled: true }],
            this.actGetListsForDiagnostics().then(() => {
                this.list.entity_responsible_diagnosis.forEach(x => {
                    this.responsibleOptions.push({
                        value:x.id,
                        text:x.name
                    })
                })
            })
        },
        cellSelected(row){
            this.getAPT(row[0].date.id)
        },
        cancell(){
            // this.$refs.selectableTable.clearSelected()
            this.newAPTForm = false
        },

        // ++++++++++++++++APT

        thirdFormAction(){
            if(this.button == 'Editar'){
                this.editAPT()
                return
            }else{
                this.saveAPT()
            }
        },

        // Nuevo APT

        newAPT(){
            this.button = 'Guardar Nuevo'
            this.newAPTForm = true
            this.responableAPT = null
            this.aptDate = ''
        }, 

        //Cambio de nombre archivo

        fileAPTSelected(){
            const name = document.querySelector('#fileAPT')
            this.fileNameAPT = name.files[0].name
        },

        //Cambio de nombre archivo de Solicitacion del APT

        fileAPTSelectedSolicitation(){
            const name = document.querySelector('#solicitationFileAPT')
            this.fileNameAPTSolicitation = name.files[0].name
        },

        // Guardar APT

        saveAPT(){
            var formData = new FormData()
            let fileSelected = ''
            fileSelected = document.querySelector("#fileAPT");
            let fileSelected2 = ''
            fileSelected2 = document.querySelector("#solicitationFileAPT");
            formData.append('core_employee_id',this.employee.id);
            formData.append('entity_responsible_diagnosis_id',this.responableAPT);
            formData.append('date',this.aptDate);
            formData.append('type_apt',this.aptType);
            formData.append('solicitation_file',(fileSelected2.files[0]? fileSelected2.files[0] : null));
            formData.append('file',(fileSelected.files[0]? fileSelected.files[0] : null));
            this.actSaveNewAPT(formData).then(() => {
                this.$emit('modals')
                this.newAPTForm = false
                this.getAPTs()
                this.newAPT()
            })
        },

        // Trae APT

        getAPT(id){
            this.actGetAPT(id).then(() => {
                this.newAPTForm = true
                this.button = 'Editar'
               this.aptDate = this.apt.date
               this.responsibleOptions.map(x=> {
                    if(x.value == this.apt.entity_responsible_diagnosis_id){
                        this.responableAPT = x.value
                    }
                })
                this.aptOptions.map(x => {
                    if(x.value == this.apt.type_apt){
                        this.aptType = x.value
                    }
                })

            })
        },

        // Editar APT

        editAPT(){
            var formData = new FormData();
            let fileSelected = ''
            fileSelected = document.querySelector("#fileAPT");
            formData.append('_method','PUT');
            formData.append('id',this.apt.id);
            formData.append('core_employee_id',this.employee.id);
            formData.append('entity_responsible_diagnosis_id',this.responableAPT);
            formData.append('date',this.aptDate);
            formData.append('type_apt',this.aptType);
            if(fileSelected.files[0]){
                formData.append('file',fileSelected.files[0]);
            }
            this.actEditAPT(formData).then(() => {
                this.newAPTForm = false
                this.$emit('modals')
                this.getAPTs()
            })
        },

        // Comunicacion de los modales antes de eliminar

        deleteModal(id){
            this.idDelete = id
            this.$emit('delete','APT',id)
        },

        // Elimina el Diagnostico

        deleteAPT(){
            this.actDeleteAPT(this.idDelete).then(()=> {
               this.getAPTs()
               this.$emit('modals')
            })
        },

        // Trae todos los APTs de un diagnostico

        getAPTs(){
            this.getResponsibles()
            this.actGetListAPT(this.employee.id).then(() => {
                this.allAPTs.items = [];
                this.allAPTs.fields = [
                    {
                        key:'responsable',
                        label: 'Ente Responsable',
                    },
                    {
                        key: 'fileS',
                        label: 'Archivo de Solicitud'
                    },
                    {
                        key: 'fileApt',
                        label: 'Archivo APT'
                    },
                    {
                        key: 'date',
                        label:'Fecha de calificación'
                    }
                ];
                this.tableAPTs.data.forEach((x) => {
                        let responsibleName = ''
                        this.responsibleOptions.forEach(y => {
                            if(x.entity_responsible_diagnosis_id == y.value){
                                responsibleName = y.text
                            }
                        })
                        let calification = {
                            date: x.date,
                            id: x.id,
                        }
                        this.allAPTs.items.push({
                            responsable:responsibleName,
                            fileS:x.solicitation_file,
                            fileApt:x.file,
                            date:calification
                        })
                })
            })
        },


    }
}
</script>

<style lang="scss">
#apt{
    .drop-container{
        h3{
        color: #1C3A4E;
        font-size: 20px;
        font-weight: 600;
        }
    }
    .file-upload-img {
        height: 100px !important;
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
            height: 100px;
            }

            span p{
                height: 150px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
    }
}
</style>