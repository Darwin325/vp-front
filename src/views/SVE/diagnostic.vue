<template>
  <div id="diagnostic" class="d-flex">
    <MainBarMenuV2/>
    <div class="layout-content container-fluid">
      <HeadingUser />
      <router-link to="/employee" class="mt-4 col-10 p-2 mx-auto d-flex align-items-center container back">
            <span class="icon-arrow-left2 mr-4"></span>
            <p class="mb-0 d-none d-lg-block">Conceptos Medicos</p>
      </router-link>
      <div class="col-10 mx-auto my-5">
          <h1 class="mt-4">Enfermedad de Origen Laboral</h1>
          <!-- informacion del trabajador -->
            <WorkerInfo :dataUser="employeeInfo.data.employee" />
            <div class="mt-5" v-if="loadingFD" id="loader"></div>
            <div v-else class="d-flex align-items-center">
                <h1 class="m-0">{{completeDiagnostic.diagnosis.diagnosis}}</h1>
                <h3 class="status ml-3 p-2 font-weight-bold rounded-pill">{{status}}</h3>
            </div>
            <p>Categoria: {{completeDiagnostic.category}}</p>
            <div class="d-flex align-items-stretch">
                <div v-for="(date,index) of dates" :key="index" class="col-3 p-0 mt-4">
                    <div class="rounded dates p-4 mx-2">
                        <p class="font-weight-bold" style="font-size:16px">{{date.title}}</p>
                        <p class="m-0" style="font-size:14px;color:#000000">{{date.entity}}</p>
                        <p style="font-size:14px;color:#454545;">{{date.date}}</p>
                    </div>
                </div>
            </div>
            <b-tabs content-class="mt-3">
                         <!-- Primer TAB -->
                        <b-tab title="Calificación">
                            <!-- Tabla de califiaciónes anteriores -->

                            <div class="shadow table-diagnostics">
                                <div class="p-3">
                                    <b-table
                                    :items="allCalifications.items"
                                    :fields="allCalifications.fields"
                                    >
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
                        </b-tab>
                        <b-tab title="APT" @click="getAPTs()">
                            <!-- Tabla de APTs -->

                            <div class="shadow table-diagnostics">
                                <div class="p-3">
                                    <b-table
                                    :items="allAPTs.items"
                                    :fields="allAPTs.fields"
                                    >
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
                        </b-tab>
                        <b-tab title="PCL" @click="getPCLs()">
                            <!-- Tabla de PCLs -->

                            <div class="shadow table-diagnostics">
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
                        </b-tab>
                    </b-tabs>
      </div>
    </div>
   </div> 
</template>
 
<script>
import { mapState,mapActions } from "vuex";
import MainBarMenuV2 from "@/components/layouts/MainBarMenuV2.vue";
import HeadingUser from "@/components/user/HeadingUser.vue";
import WorkerInfo from "../../components/healthTracker/workerInfo.vue";
export default {
    components: {
        MainBarMenuV2,
        HeadingUser,
        WorkerInfo
    },
    data() {
        return {
            dates:[],
            status:'',
            responsibleOptions:[],
            originOptions:[
                {value:'occupational',text:'Laboral'},
                {value:'regular',text:'Común'},
            ],
            allCalifications:{
                fields:[],
                items:[]
            },
            allAPTs:{
                fields:[],
                items:[]
            },
            allPCLs:{
                fields:[],
                items:[]
            },
        }
    },
    beforeMount(){
        this.actGetCompleteDiagnostic(this.$route.params.id).then(()=> {
            this.getResponsibles()
            this.diagnosticDates()
            this.qualification()
            this.getCalifications()
        })
    },
    computed: {
        ...mapState("modOhAnalyst", [
            "employeeInfo",
        ]),
        ...mapState("modDiagnostics", [
            "loadingFD",
            "completeDiagnostic",
            "tableCalifications",
            "tableAPTs",
            "tablePCLs",
            "list",
        ]),
    },
    methods:{
        ...mapActions("modDiagnostics", [
            'actGetCompleteDiagnostic',
            'actGetListCalification',
            'actGetListAPT',
            'actGetListPCL',
            'actGetListsForDiagnostics'
        ]),
        diagnosticDates(){
            if(this.completeDiagnostic.first_qualification){
                this.dates.push(
                    {
                        title:'Primera Calificación',
                        entity:'Diagnosticada por ' + this.completeDiagnostic.first_qualification.entity,
                        date:this.completeDiagnostic.first_qualification.date
                    }
                )
            }
            if(this.completeDiagnostic.last_qualification){
                this.dates.push(
                {
                    title:'Ultima calificación',
                    entity:'Diagnosticada por ' + this.completeDiagnostic.last_qualification.entity,
                    date:this.completeDiagnostic.last_qualification.date
                }
                )
            }
            if(this.completeDiagnostic.apt){
                this.dates.push(
                {
                    title:'Análisis de Puesto de Trabajo',
                    entity:'Realizada por ' + this.completeDiagnostic.apt.entity,
                    date:this.completeDiagnostic.apt.date
                }
                )
            }
            if(this.completeDiagnostic.pcl){
                this.dates.push(
                {
                    title:'PCL',
                    entity:'Calificada por ' + this.completeDiagnostic.pcl.entity,
                    date:this.completeDiagnostic.pcl.date
                }
            )
            }
        },
        qualification(){
            switch (this.completeDiagnostic.diagnosis.status) {
                case 'Qualified':
                    this.status = 'Calificada / En firme'
                    break;
                case 'controversy':
                    this.status = 'Controversia'
                    break;
                case 'study':
                    this.status = 'En estudio'
                    break;
            }
        },

        // Trae la información de los entes responsables

        getResponsibles(){
            this.actGetListsForDiagnostics().then(() => {
                this.list.entity_responsible_diagnosis.forEach(x => {
                    this.responsibleOptions.push({
                        value:x.id,
                        text:x.name
                    })
                })
            })
        },
        // Trae todas las calificaciones de un diagnostico

        getCalifications(){
            this.actGetListCalification(this.$route.params.id).then(() => {
                this.allCalifications.items = [];
                this.allCalifications.fields = [
                    {
                        key: 'date',
                        label:'Fecha de calificación'
                    },
                    {
                        key: 'origin',
                        label: 'Concepto del origen'
                    },
                    {
                        key:'responsable',
                        label: 'Ente responsable',
                    }
                ];
                this.tableCalifications.data.forEach((x) => {
                        let responsibleName = ''
                        let originName = ''
                        this.responsibleOptions.forEach(y => {
                            if(x.entity_responsible_diagnosis_id == y.value){
                                responsibleName = y.text
                            }
                        })
                        this.originOptions.forEach(y => {
                            if(x.origin_code == y.value){
                                originName = y.text
                            }
                        })
                        this.allCalifications.items.push({
                            origin: originName,
                            responsable:responsibleName,
                            date:x.date
                        })
                })
            })
        },
        getAPTs(){
            this.actGetListAPT(this.$route.params.id).then(() => {
                this.allAPTs.items = [];
                this.allAPTs.fields = [
                    {
                        key:'responsable',
                        label: 'Ente Responsable',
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
                            file:(x.file == null? '---':x.file),
                            date:calification
                        })
                })
            })
        },
        getPCLs(){
            this.actGetListPCL(this.$route.params.id).then(() => {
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
#diagnostic{
    .back{
        color: #269887;
    }
    .status{
        background: #EEF2FA;
        color: #2E5AAC;
    }
    .dates{
        font-family: Open Sans;
        background:#E9ECEE;
    }
}
</style>