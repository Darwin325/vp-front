<template>
<div id="updateEmployee">
  <b-tabs content-class="">
                <b-tab title="Fotografía de empleados" class="col-12 mt-5 mx-auto" active>
                    <h4>Selecciona un responsable</h4>
                    <p>Recuerda que la persona seleccionada, tendrá habilitado en el sistema la funcionalidad para poder cargar las fotografías de todas las personas asociadas a tu filial.</p>
                    <div class="alert alert-primary d-flex align-items-center">
                        <span class="icon icon-info text-primary mr-4"></span>
                        <p class="p-0 m-0">El sistema solo recibe archivos de imagen en formato <b>JPG</b>  ó <b>JPEG</b>, con un peso máximo de <b>1Mb</b> por cada uno.
                        Para poder relacionar la fotografía a una persona, cada archivo requiere estar nombrado con el <b>número de identificación del empleado.</b></p>
                    </div>

                    <div v-if="search" class="p-2 mt-5">
                        <p class="mt-4 choose">Busca algun trabajador por su nombre, cedula o Sharp ID</p>
                        <v-select class="mt-3 col-6 p-0 " label="name_cc_sharp_id" :options="employeesBySearch" v-model="employee" @search="filterEmployees" @input="searchNewResponsible()">
                            <template slot="no-options">
                            No se encontro ningun trabajador
                            </template>
                        </v-select>
                    </div>

                    <h4 class="mt-5">Responsable asignado</h4>
                    <div class="mt-3 table-responsive tableAbs">
                        <div class="d-flex responsible align-items-center p-2 rounded">
                            <div class="col-2">
                                <div class="d-flex flex-column"> 
                                    <img class="centerImg1 mx-auto"  src="@/assets/images/icons/employee.png" width="100%">
                                </div>
                            </div>
                            <div class="col-10">
                                <datatable
                                :columns="dataTableResponsible.columns"
                                :data="dataTableResponsible.rows"
                                class="col-12 mt-2"
                                >
                                </datatable>
                            </div>
                        </div>
                    </div>

                    <button class="regular" v-if="!search" @click="search = true">Reasignar</button>
                    <button class="btn-create new-responsive" v-if="search" @click="$bvModal.show('modal-confirm')">Delegar responsabilidad</button>

                    <h4 class="mt-5">Resumen</h4>
                    <div class="mt-3 table-responsive tableAbs">
                        <datatable
                        :columns="dataTable.columns"
                        :data="dataTable.rows"
                        class="col-12 mt-2"
                        >
                        </datatable>
                    <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
                        <Pagination :data="tablePhoto" :limit="10" @pagination-change-page="loadRowsPhoto"></Pagination>
                    </div>
                 </div>
                </b-tab>
                <b-tab title="Teléfonos de contacto">

                </b-tab>
  </b-tabs>
            <!-- 3 MODAL CONFIRMAR  -->

           <b-modal v-if="employeeInfo.data" id="modal-confirm" hide-footer centered>
                <div class="col-12 d-flex flex-column align-items-center">
                    <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="20%">
                    <h3 class="pt-5 font-weight-bold">¿Estás seguro de asignarle esta responsabilidad a {{employeeInfo.data.employee.employee}}? </h3>
                    <button class="regular mt-3" @click="$bvModal.hide('modal-confirm'),refreshData()">Cancelar</button>
                    <button class="mt-2 mb-5 col-6 btn btn-success" @click="saveResponsiblePhotos()">Guardar Cambios</button>
                </div>
            </b-modal>

            <!-- 3 MODAL PROCESO EXITOSO  -->

            <b-modal id="modal-success" hide-footer centered>
                <div class="col-12 d-flex flex-column align-items-center">
                    <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                    <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                    <p class="pt-5">{{message.message}}</p>
                    <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-success')">Entendido</button>
                </div>
            </b-modal>

            <!-- 4 MODAL PROCESO FALLIDO -->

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
import Pagination from "laravel-vue-pagination";
export default {
    components: {
        Pagination
     },
    data() {
        return {
            search:false,
            employee:{},
            dataTable:{
                columns: [],
                rows: [],
            },
            dataTableResponsible:{
                columns: [],
                rows: [],
            },
        }
    },
    computed: {
        ...mapState("modOhAnalyst", [
        "loading",
        "loading2",
        "error",
        "message",
        "tablePhoto",
        "responsiblePhoto",
        "employeeInfo",
        "employeesBySearch"
      ]),
     },
    beforeMount(){       
        this.loadRowsPhoto()
        this.loadResponsablePhoto()
        this.actGetEmployeesBySearch()
    },
    methods: {
        ...mapActions("modOhAnalyst", [
        'actCheckEmployeesWithPhoto',
        'actResponsiblePhotos',
        'actGetEmployeesBySearch',
        'actGetEmployeeInfoResponsible',
        'actAssignResponsiblePhotos'
        ]),
        filterEmployees(search,loading){
            loading(true)
            this.actGetEmployeesBySearch(search).then(() => loading(false))
        },
        loadResponsablePhoto(){
            this.search = (this.search? this.search = false: this.search)
            this.actResponsiblePhotos().then(() => {
                if(this.responsiblePhoto){
                    this.dataTableResponsible.columns = [
                                {
                                    label: "Nombre",
                                    field: "name",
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
                                    label: "Area",
                                    field: "area",
                                    align: "left",
                                    headerClass: "theading",
                                }
                                
                    ]
                    this.dataTableResponsible.rows = []
                    
                    this.dataTableResponsible.rows.push({
                            name:this.responsiblePhoto.name,
                            charge:this.responsiblePhoto.charge,
                            area:this.responsiblePhoto.area
                    })
                }else{
                    this.search = true
                }
            })
        },
        loadRowsPhoto(){
            let data = {
            page: 1
            }
            this.actCheckEmployeesWithPhoto(data).then(() =>{
                this.dataTable.columns = [
                            {
                                label: "Nombre/C.C",
                                field: "name",
                                align: "left",
                                headerClass: "theading",
                                interpolate: true
                            },
                            {
                                label: "Cargo",
                                field: "charge",
                                align: "left",
                                headerClass: "theading",
                            },
                            {
                                label: "Area",
                                field: "area",
                                align: "left",
                                headerClass: "theading",
                            },
                            {
                                label: "Fotografía",
                                field: "photo",
                                align: "left",
                                headerClass: "theading",
                                interpolate: true
                            }
                            
                ]
                this.dataTable.rows = []
                
                this.tablePhoto.data.forEach(x => {
                    let status = {}
                            switch (x.image){
                                case null :
                                status = {
                                    color:'#FFF4EC',
                                    icon: 'orange-clock.svg',
                                    text: 'Pendiente'
                                }
                                break
                                case !null:
                                status = {
                                    color:'#EDF9F0',
                                    icon: 'check.svg',
                                    text: 'Cargado'
                                }
                                break                      
                    }
                    this.dataTable.rows.push({
                            name:`${x.name}<br>C.C ${x.cc}`,
                            charge:x.charge,
                            area:x.area,
                            photo:`<span class="status" style="background-color:${status.color}"><img class="centerImg1 mr-1"  src="${require('@/assets/images/icons/' + status.icon)}" width="15px">${status.text}</span>`
                    })
                })
            })
        },
        searchNewResponsible(){
            this.actGetEmployeeInfoResponsible(this.employee.id).then(()=> {
                this.dataTableResponsible.rows = []
                    
                    this.dataTableResponsible.rows.push({
                            name:this.employeeInfo.data.employee.employee,
                            charge:this.employeeInfo.data.employee.charge,
                            area:this.employeeInfo.data.employee.area
                    })
            })
        },
        saveResponsiblePhotos(){
            this.actAssignResponsiblePhotos(this.employeeInfo.data.employee.id).then(() => {
                if(this.error.message){
                    this.$root.$emit('bv::hide::modal','modal-confirm')
                    this.$root.$emit('bv::show::modal','modal-fail')
                    this.loadResponsablePhoto()

                }else{
                    this.$root.$emit('bv::hide::modal','modal-confirm')
                    this.$root.$emit('bv::show::modal','modal-success')
                    this.loadResponsablePhoto()
                }
            })
        }
    },
}
</script>

<style lang="scss">
#updateEmployee{
    font-family: Open Sans;
    .responsible{
        background-color: #EEF2FA;
    }
    h4{
        font-weight: 600;
        font-size: 16px;
    }
    .alert{
        color:black;
    }
    .icon{
        font-size: 20px;
    }
    .regular{
        padding: 5px 15px;
        font-size: 16px;
        border-radius: 100px;
        background-color: white;
        border: 2px solid #269887;
        color: #269887;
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
}
</style>