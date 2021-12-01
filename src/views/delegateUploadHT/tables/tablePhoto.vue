<template>
  <div id="tablePhoto">
      <h4 class="mt-5 col-12">Progreso de perfiles actualizados</h4>
      <div class="d-flex align-items-center my-3">
      <div class="col-6">
          <b-progress :value="progressBarPhotos.employees_with_photo" :max="progressBarPhotos.total" class="mt-3"></b-progress>
      </div>
      <p class="col-4 m-0 font-italic .text-black-50">{{progressBarPhotos.percentage}}% Cargados</p>
      </div>
      <!------------------ Filtro -->
                <div class="col-12 m-0 p-0 d-flex justify-content-between">
                    <h4 class="mt-5">Resumen</h4>
                    <b-button v-b-toggle.filtroPhotos class="buttonColapse d-flex align-items-center float-right">
                        <div class="textButtonColapse m-3 d-flex align-items-center justify-content-between">
                            <p class="m-0 pr-2">Filtro</p>
                            <img class="centerImg1 arrow" src="@/assets/images/icons/filter_list.svg" width="15px">
                        </div>
                    </b-button>
                </div>
                <b-collapse id="filtroPhotos" class="col-12 mt-4 py-5 filter">
                    <div class=" d-flex flex-wrap">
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
                    </div>
                </b-collapse>

      <div class="mt-5" v-if="loading3" id="loader"></div>
      <div v-else>
                        <div class="mt-3 table-responsive tableAbs  check-status">
                            <b-table
                            :items="dataTable.rows"
                            class="col-12 mt-2"
                            >
                            <template #cell(Nombre)="row">
                                    {{row.item.Nombre.name}}<br>
                                    <b>c.c. {{row.item.Nombre.cc}}</b>
                            </template>
                            <template #cell(Foto)="row" >
                                    <span class="status" :style="'background-color:' + row.item.Foto.color">
                                        <img class="centerImg1 mr-1"  :src="require('@/assets/images/icons/' + row.item.Foto.icon)" width="20px">
                                        {{row.item.Foto.text}}
                                    </span>
                            </template>
                            <template #cell(Ver)="row">
                                <div v-if="row.item.Foto.img">
                                        <span :id="row.item.Nombre.cc" style="font-size:10px;" class="icon icon-eye text-info"></span>
                                        <b-popover
                                        :target="row.item.Nombre.cc"
                                        triggers="hover focus"
                                        >
                                            <img :src="serverPath + '/' + row.item.Foto.link" width="80px" height="80px">
                                        </b-popover>
                                </div>
                                <p v-else>--</p>
                            </template>
                            </b-table>
                            <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
                                <Pagination :data="tablePhoto" :limit="10" @pagination-change-page="loadRowsPhotoPag"></Pagination>
                            </div>
                        </div>
        </div>
  </div>
</template>

<script>
import { mapState,mapActions } from "vuex";
import Pagination from "laravel-vue-pagination";
import serverConfig from "../../../services/config";
export default {
    components: {
        Pagination
     },
    data() {
        return {
            serverPath: serverConfig.permisosURL,
            dataTable:{
                rows: [],
            },
            runtime:'',
            filter:'',
            filterSelected:[],
        }
    },
    computed: {
        ...mapState("modOhAnalyst", [
        "loading",
        "loading3",
        "tablePhoto",
        "progressBarPhotos"
      ]),
     },
    beforeMount(){    
        let data = {
            page: ''
        }   
        this.loadRowsPhoto(data)
        this.actGetProgressBarPhotos()
    },
    methods: {
        ...mapActions("modOhAnalyst", [
        'actCheckEmployeesWithPhoto',
        'actGetProgressBarPhotos'
        ]),
        startTipyng(){
            clearTimeout(this.runTime)
        },
        finishTipyng(){
            let data = {
                search: this.filter,
                status: this.filterSelected
            } 
            this.runTime = setTimeout(() => {
                      this.loadRowsPhoto(data)
            }, 1500);   
        },
        filterStatus(){
            let data = {
                search: this.filter,
                status: this.filterSelected
            } 
            this.loadRowsPhoto(data)
        },
        loadRowsPhoto(data){
            this.photo = true
            this.actCheckEmployeesWithPhoto(data).then(() =>{
                this.dataTable.rows = []
                
                this.tablePhoto.data.forEach(x => {
                    let status = {}
                    if (x.image == 'storage/docs_vp2/health_tracker/user-default.svg'){
                            status = {
                                color:'#FFF4EC',
                                icon: 'orange-clock.svg',
                                text: 'Pendiente',
                                img:false
                            }
                    }else{
                        status = {
                            color:'#EDF9F0',
                            icon: 'check.svg',
                            text: 'Cargado',
                            img: true,
                            link: x.image
                        }
                    }                     
                    let employee = {
                        name:x.name,
                        cc: x.cc
                    }
                    this.dataTable.rows.push({
                            Nombre:employee,
                            Cargo:x.charge,
                            Area:x.area,
                            Foto:status,
                            Ver:(status.img?status.link:'')
                    })
                })
            })
        },
        loadRowsPhotoPag(page = 1){
            let data = {
                search: this.filter,
                page:page,
                status: this.filterSelected
            }
            this.loadRowsPhoto(data)
        },
    }
}
</script>

<style lang="scss">
#tablePhoto{
    .filter{
        border: solid rgb(207, 207, 207) 1px;
        border-radius: 10px;
        background-image: url("../../../assets/images/icons/vector-seacrh-filter.svg");
        background-repeat: no-repeat;
        background-position: right bottom;
        background-size: 15%;
        h3{
            font-weight: 600;
            color:#1C6776;
        }
    }
}
</style>