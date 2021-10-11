<template>
  <div id="detailAbsenteeism" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />

      <!-- Tabla de información de trabajador -->
         
        <WorkerInfo />
         <!-- Botones y filtros de ausentismos -->
        <div class="col-10 p-2 mx-auto">
            <h2 class="col-12">Ausentismos</h2>
            <div class="mt-5 p-0 col-12 d-flex align-items-center justify-content-between">
               <button @click="newAbs()" class="btn-create new-responsive">Agregar nuevo ausentismo <span>+</span></button>
                <button class="regular text-left" @click="getHistory()">
                    <img class="centerImg1 mr-3" src="@/assets/images/icons/eye.svg" width="20px">Ver historial de modificaciones
                </button>
                <b-button v-b-toggle.filtro class="buttonColapse d-flex align-items-center float-right">
                    <div class="textButtonColapse m-3 d-flex align-items-center justify-content-between">
                        <p class="m-0 pr-2">Filtro</p>
                        <img class="centerImg1 arrow" src="@/assets/images/icons/filter_list.svg" width="15px">
                    </div>
                </b-button>
            </div>

             <!-- Tabla de ausentismos -->
            <div class="mt-4 px-3 table-responsive tableAbs">
                    <datatable
                    :columns="datatableAbs.columns"
                    :data="datatableAbs.rows"
                    :per-page="datatableAbs.perPage"
                    :page="datatableAbs.page"
                    class="col-12 mt-2"
                    >
                    <template slot-scope="{ row, columns }">
                        <tr @click="editTraining(row.id)">
                        <template>
                            <datatable-cell v-for="(column, j) in columns"
                            :key="j"
                            :column="column"
                            :row="row">
                            </datatable-cell>
                        </template>
                        </tr>
                    </template>
                    </datatable>
                    <!-- <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
                        <Pagination :data="trainingInfo" :limit="10" @pagination-change-page="loadRows"></Pagination>
                    </div> -->
                </div>

                 <!-- Modal Nuevo ausentismos -->

                <b-modal id="modal-new-abs" hide-footer centered size='lg'>
                    <div class="modal-abs">
                        <h1>Registro de Ausentismo</h1>
                        <div v-if="loading2" class="col-12">
                            <div class="mt-5" v-if="loading2" id="loader2"></div>
                        </div>
                        <div v-else>
                            <div class="px-3 table-responsive table-views">
                                <datatable
                                :columns="datatableEmployeeModal.columns"
                                :data="datatableEmployeeModal.rows"
                                class="col-12"
                                >
                                <template slot-scope="{ row, columns }">
                                    <tr>
                                    <template>
                                        <datatable-cell v-for="(column, j) in columns"
                                        :key="j"
                                        :column="column"
                                        :row="row">
                                        </datatable-cell>
                                    </template>
                                    </tr>
                                </template>
                                </datatable>
                            </div>
                            <b-tabs v-model="tabIndex" content-class="mt-5" align="center">
                                <b-tab title="Caracterización" active>
                                    <div class="col-8 mx-auto d-flex flex-column">
                                        <!-- Buscar tipo de aucensia -->
                                        <v-select class="mt-3 col-12 p-0" label="name" :options="typesAbsenteeism" v-model="typeAbsence" @search="filterTypesAbs">
                                            <template slot="no-options">
                                            Busca algún tipo de ausentismo...
                                            </template>
                                        </v-select>
                                        <!-- Si es ausencia por incapacidad... clasificación del riesgo o peligro -->
                                        <v-select v-if="typeAbsence.options" class="mt-3 col-12 p-0" label="name" :options="riskClassification" v-model="riskClassificationSelected" @search="filterRiskClassification">
                                            <template slot="no-options">
                                            Busca alguna clasificación del riesgo o peligro...
                                            </template>
                                        </v-select>
                                        <!-- Si es ausencia por incapacidad... grupo de diagnosticos -->
                                        <v-select v-if="typeAbsence.options" class="mt-3 col-12 p-0" label="code_name" :options="groupsDiagnostics" v-model="groupDiagnostic" @search="filterGroupsDiagnostics" @input="filterDiagnosticsByGroup">
                                            <template slot="no-options">
                                            Busca algún grupo de Diagnosticos...
                                            </template>
                                        </v-select>
                                        <!-- Diagnosticos filtrados por grupo -->
                                        <v-select v-if="groupDiagnostic.id" class="mt-3 col-12 p-0" label="code_name" :options="diagnostics" v-model="diagnosticSelected" @search="filterGroupsDiagnostics">
                                            <template slot="no-options">
                                            Busca algún diagnostico...
                                            </template>
                                        </v-select>

                                        <b-form-select class="mt-3" v-model="selectedOrigin" :options="optionsOrigin"></b-form-select> 

                                        <b-form-select class="mt-3" v-model="selectedIssuer" :options="optionsIssuer"></b-form-select> 

                                        <button :disabled="riskClassificationSelected == '' || typeAbsence == '' || groupDiagnostic == '' || diagnosticSelected == ''" class="my-5 mx-auto px-4 col-3 btn btn-success" @click="tabIndex = 1">Siguiente</button>

                                    </div>
                                </b-tab>
                                <b-tab :disabled="typeAbsence == '' || groupDiagnostic == '' || diagnosticSelected == ''" title="Detalle"><p>Detalle</p>
                                    <div class="col-8 mx-auto d-flex flex-column">
                                        <!-- Buscar tipo de aucensia -->
                                        <!-- Si es ausencia por incapacidad... grupo de diagnosticos -->
                                        <input class="mt-3" type="month">
                                        
                                        <input class="mt-3" type="number" name="" id="">
                                        <!-- Dia de ausencia en el trabajo -->
                                        <input class="mt-3" type="number" name="" id="">
                                        <button :disabled="typeAbsence == '' || groupDiagnostic == '' || diagnosticSelected == ''" class="my-5 mx-auto px-4 col-3 btn btn-success" @click="tabIndex = 1">Siguiente</button>

                                    </div>
                                </b-tab>
                                <b-tab title="Descripción">Descripción</b-tab>
                            </b-tabs>
                        </div>
                    </div>
                </b-modal>
        </div>
  </div>
  </div>
</template>

<script>
import { mapState,mapActions } from "vuex";
import MainBarMenuV2 from "../../components/layouts/MainBarMenuV2.vue";
import HeadingUser from "../../components/user/HeadingUser.vue";
import WorkerInfo from "../../components/healthTracker/workerInfo.vue";
export default {
    name: "detailAbsenteeism",
    components: {
    MainBarMenuV2,
    HeadingUser,
    WorkerInfo
  },
  data() {
      return {
          selectedOrigin:'',
          selectedIssuer:'',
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
          tabIndex:1,
      }
  },
  computed: {
    ...mapState("modOhAnalyst", [
        "loading",
        "loading2",
        "error",
        "message",
        "employeeInfo",
        "typesAbsenteeism",
        "groupsDiagnostics",
        "diagnostics",
        "riskClassification"
      ]),
  },
  beforeMount() {
        this.loadRows()
    },
    methods: {
        ...mapActions("modOhAnalyst", [
        'actGetEmployeeInfo',
        'actGetTypesAbsenteeism', 
        'actGetGroupsDiagnostics',
        'actGetDiagnostics',
        'actGetRiskClassification' 
        ]),
        loadRows(){
           this.datatableAbs.columns = [
                    {
                        label: "Fecha inicio",
                        field: "startDate",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Fecha final",
                        field: "endDate",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Días",
                        field: "days",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Tipo",
                        field: "type ",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Origen de la incapacidad",
                        field: "originIncapacity",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Emisor",
                        field: "emisor",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "DX",
                        field: "dx",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Certificado",
                        field: "certificate",
                        align: "left",
                        headerClass: "theading",
                    },
                    
           ]
           this.datatableAbs.rows.push({
               startDate:'12/02/21',
               endDate:'12/02/28',
               days:15,
               type:'Vacaciones',
               originIncapacity:'Inicial',
               emisor:'ARL',
               dx:15223,
               certificate:'Pendiente'
           })
        },
        newAbs(){
            this.$root.$emit('bv::show::modal','modal-new-abs')
            this.datatableEmployeeModal.columns = [
                    {
                        label: "Nombre",
                        field: "name",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Área",
                        field: "area",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Cargo",
                        field: "charge",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Fecha de ingreso",
                        field: "startDate",
                        align: "left",
                        headerClass: "theading",
                    },
                    
           ]
           this.datatableEmployeeModal.rows=[]
           this.datatableEmployeeModal.rows.push({
               name:'Roberto',
               area:'Area Especializada',
               charge:'Mesero',
               startDate:'12/02/21'
           })
           this.actGetTypesAbsenteeism() 
        },
    filterTypesAbs(search,loading){
        loading(true)
        this.actGetTypesAbsenteeism(search).then(()=> loading(false))
    },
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
    }
    },
}
</script>

<style lang="scss">
#detailAbsenteeism{
    .custom-select{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;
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
    .status{
        padding: 5px 15px;
        border-radius: 5px;
    }
    .buttonColapse{
        background: rgba(38, 152, 135, 0.14);
        border: 2px solid #269887;
        color:#269887;
        font-size: 12px;
        border-radius: 100px;
    }
    .btn-outline-success:hover, .btn-success{
        color: white;
        background-color: #269887;
        border-color: #269887;
    }
    .btn-success:hover{
        background-color: #27a391;
    }
    .regular{
        background-color: white;
        border: none;
        color: #269887;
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
    input{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;
    }
    .theading{
        padding: 10px 10px;
        background-color: #EEF2FA;
        text-align: left;
    }
    tbody tr td{
        padding: 10px 10px;
    }
}
.modal-content .modal-abs{
        font-family: Open Sans;
    h1{
        font-family: Poppins;
        font-size: 24px;
        font-style: normal;
        font-weight: 700;
        line-height: 36px;
        letter-spacing: 0em;
        text-align: center;

    }
    select.custom-select, input{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;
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
    .btn-outline-success{
        border-radius: 20px;
        color: #269887;
        border-color: #269887;
    }
    .btn-outline-success:hover, .btn-success{
        color: white;
        background-color: #269887;
        border-color: #269887;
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
            font-size: 15px;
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
}
</style>