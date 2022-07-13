<template>
  <div id="employee" class="d-flex">
    <MainBarMenuV2 />
    <div class="layout-content container-fluid">
      <HeadingUser />
        <div class="col-10 p-2 mx-auto mt-5">
            <div class="col-6 p-0 d-flex align-items-center">
                <img class="centerImg1 mr-2" src="@/assets/images/icons/face.svg" width="15px">
                <h3 class="m-0">Datos del trabajador</h3>
            </div>
            <p class="mt-4 choose">Busca algun trabajador por su nombre, cedula o Sharp ID</p>
            <v-select class="mt-3 col-6 p-0 " label="name_cc_sharp_id" :options="employeesBySearch" v-model="employee" @search="filterEmployees" @input="actGetEmployeeInfo(employee.id)">
                <template slot="no-options">
                No se encontro ningun trabajador
                </template>
            </v-select>
        </div>
        <div class="mt-5" v-if="loading" id="loader"></div>
        <div v-else class="col-10 p-2 mx-auto">
            <div v-if="!employee.id" class="col-10 mx-auto mt-5 text-center">
                <img class="centerImg1" src="@/assets/images/icons/select-category-stadistics.svg" width="20%">
                <p>Selecciona una Empecemos con la búsqueda de un trabajador</p>
            </div>
            <WorkerInfo v-if="employee.id" :dataUser="employeeInfo.data.employee" />
                     <!-- Factores de Salud -->
            <HealthFactors v-if="employee.id" :dataUser="employeeInfo.data.health_factors" />
            <hr class="my-4">
             <!-- Ausentismos -->
            <Absenteeism v-if="employee.id" :dataUser="employeeInfo.data.employee" :userAbs="employeeInfo.data.absenteeism" :totalAbsenteeism="employeeInfo.data.total_absenteeism" :filterButton="false" :HistoryButtonAbs="true" stadistics="resume" :pagination="false"/>
            <ComingSoon/>
        </div>
    </div>
</div>
</template>

<script>
import { mapState,mapActions } from "vuex";
import WorkerInfo from "../../components/healthTracker/workerInfo.vue";
import MainBarMenuV2 from "../../components/layouts/MainBarMenuV2.vue";
import HeadingUser from "../../components/user/HeadingUser.vue";
import Absenteeism from "../../components/healthTracker/absenteeism.vue"
import ComingSoon from "../../components/healthTracker/comingSoon.vue"
import HealthFactors from "./healthFactorsResume.vue"
export default {
    name: "employee",
    components: {
    MainBarMenuV2,
    HeadingUser,
    WorkerInfo,
    Absenteeism,
    ComingSoon,
    HealthFactors
  },
    data() {
        return {
            employee:{},
            runtime:''
        }
    },
    computed: {
    ...mapState("modOhAnalyst", [
        "loading",
        "loading2",
        "error",
        "message",
        "employeeInfo",
        "employeesBySearch",
        "previousUser"
      ]),
  },
  beforeMount() {
        let data = {
            search:''
        }
        this.actGetEmployeesBySearch(data)
        var checkEmployee = localStorage.getItem('employee')
        if(checkEmployee){
            this.actGetEmployeeInfoLocal()
            this.employee = this.employeeInfo.data.employee
        }
  },
    methods: {
        ...mapActions("modOhAnalyst", [
        'actGetEmployeeInfo',
        'actGetEmployeesBySearch',
        'actGetEmployeeInfoLocal'
        ]),

        filterEmployees(search,loading){
            loading(true)
            let data = {
                search: search,
            }
            this.actGetEmployeesBySearch(data).then(() => loading(false))
        },
    },
}
</script>

<style lang="scss">
#employee {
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
}
</style>