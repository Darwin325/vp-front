<template>
  <div id="tablesSve6Risk" class="mt-5 col-12">
      <div class="d-flex col-6 buttons-tables justify-content-end float-right">
          <b-button v-b-toggle.filtroTablesSve class="buttonColapse d-flex align-items-center float-right">
                        <div class="m-3 d-flex align-items-center justify-content-between">
                            <p class="m-0 pr-2">Filtro</p>
                            <img class="centerImg1 arrow" src="@/assets/images/icons/filter_list.svg" width="15px">
                        </div>
           </b-button>
           <button  @click="$bvModal.show('modal-create-ges')" class="btn-create new-responsive ml-3">Agregar nuevo GES<span>+</span></button>
      </div>
  <b-tabs content-class="mt-5 col-12 m-0 p-0">
     <b-collapse id="filtroTablesSve" class="col-12 mt-4 py-5 filter">
                    <!-- <div class=" d-flex flex-wrap">
                        <div class="col-xl-5 col-sm-10 my-3">
                            <h3>Busqueda:</h3>
                            <input v-model="filter" @keydown="startTipyng()" @keyup="finishTipyng()" type="text" class="form-control my-3 input-vp2" placeholder="Busqueda por Nombre o punto de venta">
                        </div>
                        <div class="col-xl-5 col-sm-10">
                            <h3>Estado de novedad:</h3>
                            <div class="d-flex flex-wrap">
                                <div class="m-3 d-flex align-items-center">
                                    <input v-model="filterSelected" type="radio" v-on:change="filterStatus()" id="approved" name="approved" value="approved">
                                    <label for="approved">
                                        <span class="status mt-4 p-3" style="background-color:#EDF9F0">
                                            <img class="centerImg1 mr-3"  src="@/assets/images/icons/check.svg" width="20px">Cargado
                                        </span>
                                    </label>
                                </div>
                                <div class="m-3 d-flex align-items-center">
                                    <input v-model="filterSelected" type="radio" v-on:change="filterStatus()" id="pending" name="pending" value="pending">
                                    <label for="pending">
                                        <span class="status mt-4 p-3" style="background-color:#FFF4EC">
                                            <img class="centerImg1 mr-3"  src="@/assets/images/icons/orange-clock.svg" width="20px">Pendiente
                                        </span>
                                    </label>
                                </div>
                                <div class="m-3 d-flex align-items-center">
                                    <input v-model="filterSelected" type="radio" v-on:change="filterStatus()" id="pending" name="pending" value=""> <p class="m-0">Todos</p>
                                </div>
                            </div>
                        </div>
                    </div> -->
                </b-collapse>
    <b-tab title="GES Administrativo" active>
        <b-table
        :items="dataTable.rows"
        :fields="dataTable.fields"
        class="col-12 mt-2 table-views"
        >
            <template #cell(type)="row" >
                    <span class="status" :style="'background-color:' + row.item.type.color">
                        <img class="centerImg1 mr-1"  :src="require('@/assets/images/icons/' + row.item.type.icon)" width="20px">
                        {{row.item.type.text}}
                    </span>
            </template>
        </b-table>
        <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
            <!-- <Pagination :data="tablePhoto" :limit="10" @pagination-change-page="loadRowsPhotoPag"></Pagination> -->
        </div>
    </b-tab>
    <b-tab title="GES Operativo"><p>GES Operativo</p>

    </b-tab>
  </b-tabs>

  <!-- 3 MODAL CREACIÓN SVE -- EXITOSO  -->

        <b-modal id="modal-create-ges" hide-footer centered>
            <div class="mt-5" v-if="loading2" id="loader"></div>
            <div v-else class="col-12 d-flex flex-column align-items-center">
                <h3 class="pt-2 mb-2 font-weight-bold">Agregar nuevo GES</h3>
                <p class="mb-5">Asignale un tipo de GES y un nuevo nombre</p>
                <b-tabs v-model="tabIndex" content-class="mt-5 text-center">
                    <b-tab title="Identifica el GES">
                        <div class="d-flex flex-column align-items-center">
                        <b-form-select class="mt-2" v-model="selectedGES" :options="optionsGES"/>
                            <input type="text" class="col-12 mt-3 input-vp2" v-model="nameGES" placeholder="Nombre del GES">
                            <button class="regular mt-3" @click="$bvModal.hide('modal-create-ges')">Cancelar</button>
                            <button :disabled="selectedGES == null || nameGES == ''" class="mt-2 mb-5 col-6 btn btn-success" @click="createEditGes()">{{actionButton}} GES</button>
                        </div>
                    </b-tab>
                    <b-tab :disabled="gesCreate">
                        <p>GES Operativo</p>
                        <template #title>
                            <b-spinner v-if="loading3" type="border" small></b-spinner> Agregar empleados
                        </template>
                            <v-select class="mt-3 col-12 p-0 " label="name_cc_sharp_id" :options="employeesBySearch" v-model="employee" @search="filterEmployees" @input="actGetEmployeeInfo(employee.id)">
                                <template slot="no-options">
                                No se encontro ningun trabajador
                                </template>
                            </v-select>
                    </b-tab>
                </b-tabs>
            </div>
        </b-modal>

        <!-- 3 MODAL CREACIÓN LINEA DE NEGOCIO -- EXITOSO  -->

        <b-modal id="modal-success" hide-footer centered>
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
import { mapState, mapActions } from "vuex";
// import Pagination from "laravel-vue-pagination";
export default {
    components: {
        // Pagination
     },
     data() {
         return {
             tabIndex:0,
             employee:{},
             selectedGES:null,
             nameGES:'',
             optionsGES:[
                 {value:null,text:'Selecciona un tipo de Ges'},
                 {value:'administrative',text:'GES Administrativo'},
                 {value:'operative',text:'GES Operativo'},
             ],
             actionButton:'Crear',
             gesCreate:true,
             dataTable:{
                rows: [],
                fields:[]
            },
         }
     },
     computed: {
        ...mapState("modSVE", [
        "loading",
        "loading2",
        "loading3",
        "error",
        "message",
        "newSVE",
        "tableSVE"
      ]),
      ...mapState("modOhAnalyst", [
        "employeeInfo",
        "employeesBySearch",
        "previousUser"
      ]),
     },
     beforeMount(){
         let data = {
             type:'administrative'
         }
         this.loadRows(data)
     },
     methods: {
         ...mapActions("modSVE", [
        "actSaveSVE",
        "actGetSVETable"
        ]),
        ...mapActions("modOhAnalyst", [
        'actGetEmployeeInfo',
        'actGetEmployeesBySearch',
        ]),
        createEditGes(){
             let data = {
                name: this.nameGES,
                code_type_ges:this.selectedGES
             }
             this.actSaveSVE(data).then(() => {
                 this.gesCreate = false
                 this.tabIndex = 1
             })
        },
        filterEmployees(search,loading){
            loading(true)
            let data = {
                search: search,
            }
            this.actGetEmployeesBySearch(data).then(() => loading(false))
        },
        loadRows(data){
            this.actGetSVETable(data).then(() =>{
                this.dataTable.fields =  [
                    {
                        key: 'name',
                        label:'Nombre GES'
                    },
                    {
                        key: 'people',
                        label:'Total de Personas'
                    },
                    {
                        key: 'type',
                        label: 'Caracterización del GES',
                    }
                ],
                this.dataTable.rows = []
                
                this.tableSVE.data.forEach(x => {
                    let status = {}
                    switch (x.characterization_code) {
                        case null:
                                status = {
                                color:'#F5F5F5',
                                icon: 'close_gray.svg',
                                text: 'Pendiente',
                                img:false
                                }   
                            break;
                    
                        default:
                            break;
                    }                    
                    this.dataTable.rows.push({
                            'name': x.name,
                            'people' : x.total_employees,
                            'type':status
                    })
                })
            })
        },
     }


}
</script>

<style lang="scss">
#tablesSve6Risk{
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
    .filter{
        border: solid rgb(207, 207, 207) 1px;
        border-radius: 10px;
        background-image: url("../../assets/images/icons/vector-seacrh-filter.svg");
        background-repeat: no-repeat;
        background-position: right bottom;
        background-size: 15%;
        h3{
            font-weight: 600;
            color:#1C6776;
        }
    }
    .textButtonColapse{
            border:none;
            padding: 4px 10px;
            font-size: 11px;
            height: 25px;
            border-radius: 10px;
            margin: 5px 0;
    }
    .buttonColapse{
        background: rgba(38, 152, 135, 0.14);
        border: 2px solid #269887;
        color:#269887;
        font-size: 14px;
        border-radius: 100px;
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
    .buttons-tables{
        margin-bottom: -30px;
    }
    .status{
        padding: 5px 10px;
        border-radius: 20px;
        font-size: 14px;
        }
    .table-views{
        height: 400px;
        border-radius: 8px;
        padding: 0;
        thead{
            background-color: #EEF2FA;
            border-radius: 10px;
            border: none;
            th{
            font-size: 14px;
            border: none;
            }
        }
        .theading{
            padding: 15px 15px;
        }
    }

}
    .modal-content{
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
        select.custom-select{
            padding: 10px 10px;
            font-size: 15px;
            height: 50px;
            border-radius: 10px;
        }
        .input-vp2, button{
            padding: 10px 10px;
            font-size: 15px;
            height: 50px;
            border-radius: 10px;
            border: solid 1px gray;
        }
        .input-vp2{
            padding: 10px 10px;
            font-size: 15px;
            height: 50px;
            border-radius: 10px;
            border: solid 1px gray;
        }
    }

</style>