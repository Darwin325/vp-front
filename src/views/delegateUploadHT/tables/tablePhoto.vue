<template>
  <div id="tablePhoto">
      <div class="mt-5" v-if="loading3" id="loader"></div>
      <div v-else>
                        <h4 class="mt-5">Resumen</h4>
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
        }
    },
    computed: {
        ...mapState("modOhAnalyst", [
        "loading",
        "loading3",
        "tablePhoto",
      ]),
     },
    beforeMount(){    
        let data = {
            page: ''
        }   
        this.loadRowsPhoto(data)
    },
    methods: {
        ...mapActions("modOhAnalyst", [
        'actCheckEmployeesWithPhoto',
        ]),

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
                page:page
            }
            this.loadRowsPhoto(data)
        },
    }
}
</script>

<style>

</style>