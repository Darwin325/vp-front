<template>
<div id="charges" class="col-12 p-0">
    <div class="row">
        <div>
            <!-- CREAR -->

            <!-- 1 MODAL CREACIÓN BOLSA DE APOYO -->

        <b-modal id="modal-create-ch" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">agregar Cargo</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre del Cargo">
                <b-form-select class="mt-3" v-model="selectedch" :options="optionsch"></b-form-select> 
                <button :disabled="nameLN === '' ||  selectedch === {name:'default',pro_line_deals:0}" class="mt-5 col-6 btn btn-outline-success" @click="nextStep1CH('next')">Guardar Cambios</button>
                <button class="regular" @click="$bvModal.hide('modal-create-ch')">Cancelar</button>
            </div>
        </b-modal>

            <!-- 2 MODAL CREACIÓN BOLSA DE APOYO -->

        <!-- <b-modal id="modal-create2-sc" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de guardar este Escenario?</h3>
                <p class="pt-5"><span class="text-uppercase font-weight-bold">{{nameLN}}</span></p>
                <p style="font-size:14px;">Lineas de Negocio: </p> <div style="font-size:13px;">{{selectedsc.name}}</div>
                <button class="regular mt-3" @click="nextStep1SC('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep1SC('save')">Guardar Cambios</button>
            </div>
        </b-modal> -->

            <!-- 3 MODAL CREACIÓN LINEA DE NEGOCIO -- EXITOSO  -->

        <!-- <b-modal id="modal-create3-sc" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-create3-sc')">Entendido</button>
            </div>
        </b-modal> -->

        <!-- 3 MODAL FALLO DE OPERACIÓN -- FALLIDO -->

        <!-- <b-modal id="modal-fail-sc" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/close.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
                <p class="pt-5">{{error.trace.message[0]}}</p>
                <button class="mt-2 mb-5 col-6 btn btn-danger" @click="$bvModal.hide('modal-fail-sc')">Entendido</button>
            </div>
        </b-modal>  -->

        <!-- EDITAR/ELIMINAR -->

        <!-- 1 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-edit-sc" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">Editar Escenario</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre de la bolsa de apoyo">
                <b-form-select class="mt-3" v-model="selectedsc" :options="optionssc"></b-form-select> 
                <button :disabled="checkEdit" class="mt-5 col-6 btn btn-outline-success" @click="nextStep2SC('next')">Guardar Cambios</button>
                <button class="delete" @click="nextStep2SC('nextD')">Borrar Escenario <img src="@/assets/images/icons/delete_trash.svg" alt=""></button>
            </div>
        </b-modal> -->

        <!-- 2 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-edit2-sc" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de modificar este Escenario?</h3>
                <p class="pt-5"><span class="text-uppercase font-weight-bold">{{nameLN}}</span></p>
                <p style="font-size:14px;">Lineas de Negocio: </p> <div style="font-size:13px;">{{selectedsc.name}}</div>
                <button class="regular mt-3" @click="nextStep2SC('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep2SC('edit')">Guardar Cambios</button>
            </div>
        </b-modal> -->

            <!-- 3 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-edit3-sc" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-edit3-sc')">Entendido</button>
            </div>
        </b-modal> -->

        <!-- 4 MODAL ELIMINAR LINEA DE NEGOCIO -->

       <!-- <b-modal id="modal-delete-sc" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de eliminar el Escenario?</h3>
                <p class="pt-5 text-danger">Al confirmar no podrás recuperar los cambios.</p>
                <p class="pt-5"><span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep2SC('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-danger" @click="nextStep2SC('delete')">Borrar línea de negocio</button>
            </div>
        </b-modal> -->

        <!-- 5 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <!-- <b-modal id="modal-delete2-sc" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-delete2-sc')">Entendido</button>
            </div>
        </b-modal> -->
</div>
    </div>
    <div class="row">
        <SelectSettings/>
        <!-- Boton Crear Cargo -->
        <div class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create" @click="$bvModal.show('modal-create-ch')">Agregar Cargo <span>+</span></button>
        </div>
    </div>
    <div class="row">
        <div class="mt-5" v-if="loading" id="loader"></div>
        <div v-else class="col-8 table-views">
          <div class="table-responsive">
              <div class="t-head">
                  <p>Lista de Cargos</p>
              </div>
              <div class="px-3">
              <input v-model="datatable.filter" type="text" class="form-control mt-5 input-vp2" placeholder="Buscar Cargo">
              </div>
              <div class="mx-3">
                <datatable
                :columns="datatable.columns"
                :data="datatable.rows"
                :filter="datatable.filter"
                :per-page="datatable.perPage"
                :page="datatable.page"
                class="col-12 mt-5"
                >
                <template slot-scope="{ row, columns }">
                    <tr @click="editCharges(row)">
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
                    <Pagination :data="charges.data" :limit="10" @pagination-change-page="getFilterDp"></Pagination>
                </div>
            </div>
          </div>
        </div>
    </div>
</div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import Pagination from "laravel-vue-pagination";
import SelectSettings from "@/components/platformSettings/selectSettings.vue"
export default {
    name: "LineBusiness",
    components: { Pagination, SelectSettings },
    data() {
        return {
            selectedch: {name:'default',pro_line_deals:0},
            optionsch:[{ value: {name:'default',pro_line_deals:0}, text: 'Asigna una categoria' }],
            indexRow:0,
            nameLN:'',
            modalCreateNew:'',
            datatable: {
                total: 18,
                filter: "",
                perPage: 9,
                last_page: 2,
                page: 1,
                columns: [],
                rows: [],
            },
        }
    },
    beforeMount() {
        this.loadRows()
    },
    computed: {
    ...mapState("modPlatformSettings", [
        "charges",
        "services",
        "loading",
        "error",
        "message"
      ]),
    
    checkEdit: function () {
        return this.nameLN === ''
    }
  },
    methods: {

    ...mapActions("modPlatformSettings", [
        'actCharges',
      'actServices',
      'actSaveScenario',
      'actUpdateScenario',
      'actDeleteScenario'
      ]),


        nextStep1CH(x){
            let data = {
                        "name" : this.nameLN,
                        "pro_line_deal_id": this.selectedsc.id
                    }
            switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-create-sc')
                    this.$root.$emit('bv::show::modal','modal-create2-sc')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-create2-sc')
                    this.$root.$emit('bv::show::modal','modal-create-sc')
                    break;
                case 'save':
                    this.actSaveScenario(data).then(() =>{
                        if(this.error.data){
                            this.$root.$emit('bv::hide::modal','modal-create2-sc')
                            this.$root.$emit('bv::show::modal','modal-fail-sc')
                            return                 
                        }else{
                            this.nameLN = ''
                            this.selectedsc = {name:'default',pro_line_deals:0}
                            this.optionssc=[{ value: null, text: 'Asigna una linea de Negocio' }]
                            this.$root.$emit('bv::hide::modal','modal-create2-sc')
                            this.$root.$emit('bv::show::modal','modal-create3-sc')
                            this.loadRows()
                        }
                        })
                    break;
                default:
            }
        },
        loadRows(){
            this.actServices().then(() => {
                console.log(this.services)
                let line_deals = []
                let support_bags = []
                this.services.line_deal.forEach(x => {
                    line_deals.push({
                            value: {
                            'id':x.id,
                            'name': x.name,
                            'categoria_padre_id':1
                            },
                            text: x.name
                    })
                })
                this.services.support_bag.forEach(x => {
                    support_bags.push({
                            value: {
                            'id':x.id,
                            'name': x.name,
                            'categoria_padre_id':2
                            },
                            text: x.name
                    })
                })
                this.optionsch.push({
                        label: 'Lineas de Negocio',
                        options: line_deals
                },{
                        label: 'Bolsas de Apoyo',
                        options: support_bags
                })
            })
            this.datatable = {
                total: 18,
                filter: "",
                perPage: 9,
                last_page: 2,
                page: 1,
                columns: [],
                rows: [],
            }
            this.datatable.columns =  [
                    {
                        label: "Cargo",
                        field: "name",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Categoría",
                        field: "category",
                        align: "left",
                        headerClass: "theading",
                        interpolate: true,
                    }
                ];

            let page = {};
            page = {
                    'page':this.datatable.page,
                    };

            this.actScenarios(page).then(() => {
                if(this.lineDeals.data.data){
                    this.scenarios.data.data.forEach(x => {
                    this.datatable.rows.push({
                            value: x.id,
                            text: x.name,
                            lineDeals: x.line_deal_name
                        })  
                    })
                }      
            })
        },
        editScenarios(row){
            this.nameLN = row.text
            this.optionssc.forEach(x => {
                   if(x.text === row.lineDeals){
                       this.selectedsc = x.value
                   }
            })
            this.indexRow = row.value - 1
            this.$root.$emit('bv::show::modal','modal-edit-sc')
        },
        nextStep2SC(x){
            let id = (this.indexRow + 1)
            let data = {
                        "name" : this.nameLN,
                        "pro_line_deal_id": this.selectedsc.id,
                        "id": id
                    }
             
            console.log(data)
          switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-edit-sc')
                    this.$root.$emit('bv::show::modal','modal-edit2-sc')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-edit2-sc')
                    this.$root.$emit('bv::hide::modal','modal-delete-sc')
                    this.$root.$emit('bv::show::modal','modal-edit-sc')
                    break;
                case 'edit':                 
                            this.actUpdateScenario(data).then(() =>{
                                if(this.error.data){
                                    this.nameLN = ''
                                    this.selectedsc = {name:'default',pro_line_deals:0}
                                    this.$root.$emit('bv::hide::modal','modal-create2-sc')
                                    this.$root.$emit('bv::show::modal','modal-fail-sc')
                                    return                 
                                }else{
                                    this.nameLN = ''
                                    this.selectedsc = {name:'default',pro_line_deals:0}
                                    this.$root.$emit('bv::hide::modal','modal-edit2-sc')
                                    this.$root.$emit('bv::show::modal','modal-edit3-sc')
                                    this.loadRows()
                                }
                            })
                    break;
                case 'nextD':
                    this.$root.$emit('bv::hide::modal','modal-edit-sc')
                    this.$root.$emit('bv::show::modal','modal-delete-sc')
                    break;
                case 'delete':
                    this.actDeleteScenario(id).then(() => {
                        this.nameLN = ''
                        this.selectedlb = []
                        this.$root.$emit('bv::hide::modal','modal-delete-sc')
                        this.$root.$emit('bv::show::modal','modal-delete2-sc')
                        this.loadRows()
                    }).catch((response) => {
                        this.$root.$emit('bv::hide::modal','modal-delete-sc')
                        this.$root.$emit('bv::show::modal','modal-fail-sc')
                        this.error.flag = true;
                        this.error.class = "is-invalid";
                        this.error.message = "No se pudo conectar al servicio: error: "+response;
          });
                    break;
                default:
            }  
        },

        getFilterDp(page = 1){
            let data2 = [];
            data2 = {
                    'page':page,
                    };

            //alert(JSON.stringify(data));
            this.actScenarios(data2).then(() =>{
                    this.loadRows()
                })
        },


    },
}
  
</script>
<style lang="scss">
#charges{
    .table-views{
        box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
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