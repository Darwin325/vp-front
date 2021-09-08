<template>
    <div id="training" class="row">
        <div v-if="loading" class="col-12">
                    <div class="mt-5" v-if="loading" id="loader"></div>
                </div>

                <div v-else class="px-3 table-responsive table-views">
                    <datatable
                    :columns="datatable.columns"
                    :data="datatable.rows"
                    :filter="datatable.filter"
                    :per-page="datatable.perPage"
                    :page="datatable.page"
                    class="col-12 mt-5"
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
                    <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
                        <Pagination :data="trainingInfo" :limit="10" @pagination-change-page="loadRows"></Pagination>
                    </div>
                </div>
    </div>          
</template>

<script>
import { mapActions, mapState } from "vuex";
import Pagination from "laravel-vue-pagination";
import serverConfig from "./../../services/config";
export default {
    name: "training",
    components: { Pagination },
    data() {
        return {
            serverPath: serverConfig.permisosURL,
            datatable: {
                total: 18,
                perPage: 20,
                columns: [],
                rows: [],
            },
        }
    },
    beforeMount(){
        this.loadRows()
    },
    computed: {
        ...mapState("modPayRollNews", [
        "trainingInfo",
        "loading",
        "error",
        "message",
        ]),
    },
    methods: {
        ...mapActions("modPayRollNews", [
        'actGetTrainingInfo',
        'actGetTrainingInfoById'
        ]),
        loadRows(page = 1){
            let data2 = [];
            data2 = {
                    'page':page,
                    };
            this.actGetTrainingInfo(data2).then(() =>{
               this.datatable.columns =  [
                    {
                        label: "Nombre y apellidos",
                        field: "name_employee",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Categoria",
                        field: "category_name",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Punto de Venta",
                        field: "point_sale",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Estado de novedad",
                        field: "status",
                        align: "left",
                        headerClass: "theading",
                        representedAs: ({status}) => `<span class="status" style="background-color:${status.color}"><img class="centerImg1 mr-3"  src="${status.icon}" width="20px">${status.text}</span>`,
                        interpolate: true,
                    }
                    
                ];
                this.datatable.rows = []
                this.trainingInfo.data.forEach(x=>{
                    let status = {}
                    switch (x.status){
                        case 'Pendiente' :
                        status = {
                            color:'#FFF4EC',
                            icon: this.serverPath + '/img/' + 'orange-clock.svg',
                            text:'Pendiente'

                        }
                    }
                    this.datatable.rows.push({
                        id: x.id,
                        name_employee:x.name_employee,
                        category_name: x.category_name,
                        point_sale: x.point_sale,
                        status: status,
                    })
                })
            })
        },
        editTraining(id){
            this.actGetTrainingInfoById(id)
        }
    },
}
</script>

<style lang="scss">
#training{
    .status{
        padding: 5px 15px;
        border-radius: 20px;
    }
    .table-views{
        border-radius: 8px;
        padding: 0;
        margin: 30px 5px;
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
        thead tr{
            background-color: #EEF2FA;
            border-radius: 10px;
            text-align: left;
        }
        .theading{
            padding: 15px 15px;
        }
        tbody tr {
            border-radius: 10px;
        }
        tbody tr td{
            padding: 15px 15px;
            cursor: pointer;
        }
        tbody tr:hover{
            background-color: #F5F5F5;
        }
    }
}
select.custom-select{
            padding: 10px 10px;
            font-size: 15px;
            height: 50px;
            border-radius: 10px;
        }
</style>