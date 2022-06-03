<template>
<div id="charges" class="col-12 p-0">
    <div class="row-center">
        <div>
            <!-- CREAR -->

            <!-- 1 MODAL CREACIÓN BOLSA DE APOYO -->

        <b-modal id="modal-create-ch" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">agregar Cargo</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre del Cargo">
                <v-select class="mt-3 col-12 p-0" label="name" v-model="selectedGch" :options="services.section"/>
                <b-form-select class="mt-3" v-model="selectedch" :options="optionsch" @change="getScenarios"></b-form-select>
                <b-form-select v-if="(scenarios.data ? scenarios.data[0] : false) && selectedch.name !== 'default' && selectedch.categoria_padre_id == 1" class="mt-3" v-model="selectedZ" :options="optionsZ"></b-form-select>
                <b-form-select class="mt-3" v-model="selectedR" :options="optionsR"></b-form-select>
                <b-form-group label="¿Este cargo estará en periodo de entrenamiento?" v-slot="{ ariaDescribedby }" class="mt-4 mb-0 fs-6 col-12 p-0" style="font-size:14px; text-align:left">
                    <b-form-radio-group>
                        <b-form-radio class="col-4" style="font-size:16px;" v-model="training" :aria-describedby="ariaDescribedby" name="some-radios" value= "true" >Si</b-form-radio>
                        <b-form-radio class="col-4" style="font-size:16px;" v-model="training" :aria-describedby="ariaDescribedby" name="some-radios" value = "false" >No</b-form-radio>
                    </b-form-radio-group>
                </b-form-group>
                <div v-if="loading" class="loaderSmall"></div>
                <button v-else :disabled="nameLN === '' ||  selectedch.name === 'default'|| selectedGch.name == 'Selecciona un grupo de Cargos' || selectedR.id == null || training == null" class="mt-5 col-6 btn btn-outline-success" @click="nextStep1CH('next')">Guardar Cambios</button>
                <button class="regular" @click="$bvModal.hide('modal-create-ch')">Cancelar</button>
            </div>
        </b-modal>

            <!-- 2 MODAL CREACIÓN BOLSA DE APOYO -->

        <b-modal id="modal-create2-ch" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de guardar este Cargo?</h3>
                <p class="pt-5"><span class="text-uppercase font-weight-bold">{{nameLN}}</span></p>
                <p v-if="training == 'true'" class="mb-4"><span class="text-uppercase" style="color: #ff6700;">Cargo de entrenamiento</span></p>
                <p v-if="selectedch.id" style="font-size:16px;"><span class="font-weight-bold">Grupo de Cargos: </span>{{selectedGch.name}}</p>
                <p v-if="selectedch.id" style="font-size:16px;"><span class="font-weight-bold">Lineas de Negocio: </span>{{selectedch.name}}</p>
                <p v-if="selectedZ.id" style="font-size:16px;"><span class="font-weight-bold">Escenario: </span>{{selectedZ.name}}</p>
                <p v-if="selectedR.id" style="font-size:16px;"><span class="font-weight-bold">Rol: </span>{{selectedR.name}}</p>
                <button class="regular mt-3" @click="nextStep1CH('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep1CH('save')">Guardar Cambios</button>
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

        <!-- EDITAR/ELIMINAR -->

        <!-- 1 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-edit-ch" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">Editar Cargo</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre del Cargo">
                <v-select class="mt-3 col-12 p-0" label="name" v-model="selectedGch" :options="services.section"/>
                <b-form-select class="mt-3" v-model="selectedch" :options="optionsch" @change="getScenarios"></b-form-select>
                <b-form-select v-if="(scenarios.data ? scenarios.data[0] : false) && selectedch.name !== 'default' && selectedch.categoria_padre_id == 1" class="mt-3" v-model="selectedZ" :options="optionsZ"></b-form-select>
                <b-form-select class="mt-3" v-model="selectedR" :options="optionsR"></b-form-select>
                <b-form-group label="¿Este cargo estará en periodo de entrenamiento?" v-slot="{ ariaDescribedby }" class="mt-4 mb-0 fs-6 col-12 p-0" style="font-size:14px; text-align:left">
                        <b-form-radio class="col-4" style="font-size:16px;" v-model="training" :aria-describedby="ariaDescribedby" name="some-radios" value="true">Si</b-form-radio>
                        <b-form-radio class="col-4" style="font-size:16px;" v-model="training" :aria-describedby="ariaDescribedby" name="some-radios" value="false">No</b-form-radio>
                </b-form-group>
                <div v-if="loading" class="loaderSmall"></div>
                <button v-else :disabled="nameLN === '' ||  selectedch.name === 'default'|| selectedGch.name == 'Selecciona un grupo de Cargos' || (((scenarios.data ? scenarios.data[0] : false) && selectedch.categoria_padre_id == 1)? selectedZ.name == 'default': false) || selectedR.id == null || training == null" class="mt-5 col-6 btn btn-outline-success" @click="nextStep2CH('next')">Guardar Cambios</button>
                <button class="delete" @click="nextStep2CH('nextD')">Borrar Cargo <img src="@/assets/images/icons/delete_trash.svg" alt=""></button>
            </div>
        </b-modal>

        <!-- 2 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-edit2-ch" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de modificar este Cargo?</h3>
                <p class="pt-5"><span class="text-uppercase font-weight-bold">{{nameLN}}</span></p>
                <p v-if="training == 'true'" class="mb-4"><span class="text-uppercase" style="color: #ff6700;">Cargo de entrenamiento</span></p>
                <p v-if="selectedch.id" style="font-size:16px;"><span class="font-weight-bold">Grupo de Cargos: </span>{{selectedGch.name}}</p>
                <p v-if="selectedch.id" style="font-size:16px;"><span class="font-weight-bold">Lineas de Negocio: </span>{{selectedch.name}}</p>
                <p v-if="selectedZ.id" style="font-size:16px;"><span class="font-weight-bold">Escenario: </span>{{selectedZ.name}}</p>
                <p v-if="selectedR.id" style="font-size:16px;"><span class="font-weight-bold">Rol: </span>{{selectedR.name}}</p>
                <button class="regular mt-3" @click="nextStep2CH('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep2CH('edit')">Guardar Cambios</button>
            </div>
        </b-modal>


        <!-- 4 MODAL ELIMINAR LINEA DE NEGOCIO -->

       <b-modal id="modal-delete-ch" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de eliminar el Cargo?</h3>
                <p class="pt-5 text-danger">Al confirmar no podrás recuperar los cambios.</p>
                <p class="pt-5"><span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep2CH('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-danger" @click="nextStep2CH('delete')">Borrar línea de negocio</button>
            </div>
        </b-modal>

</div>
    </div>
    <div class="row">
        <SelectSettings/>
        <!-- Boton Crear Cargo -->
        <div class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create new-responsive" @click="create">Agregar Cargo <span>+</span></button>
        </div>
    </div>
    <div class="row">
        <div class="col-md-8 col-sm-12 table-views">
          <div class="table-responsive">
              <div class="t-head">
                  <p>Lista de Cargos</p>
              </div>
              <div class="px-3">
              <input v-model="filter" @keydown="startTipyng()" @keyup="finishTipyng()" type="text" class="form-control mt-5 input-vp2" placeholder="Buscar Cargo">
              </div>
              <div class="mt-5" v-if="loading" id="loader"></div>
              <div v-else class="px-3 table-responsive">
                <datatable
                :columns="datatable.columns"
                :data="datatable.rows"
                :filter="datatable.filter"
                :per-page="datatable.perPage"
                :page="datatable.page"
                class="col-12 mt-5"
                >
                <template slot-scope="{ row, columns }">
                    <tr @click="editCharge(row)">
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
            runTime:'',
            selectedch: {name:'default',pro_line_deals:null,categoria_padre_id:0},
            optionsch:[{ value: {name:'default',pro_line_deals:null,categoria_padre_id:0}, text: 'Asigna una categoria' }],
            selectedZ: {name:'default',id:null},
            optionsZ:[{ value: {name:'default',id:null}, text: 'Asigna un escenario' }],
            selectedR: {name:'default',id:null},
            optionsR:[{ value: {name:'default',id:null}, text: 'Asigna un Rol en la plataforma' }],
            selectedGch: {name:'Selecciona un grupo de Cargos'},
            training:false,
            indexRow:0,
            nameLN:'',
            modalCreateNew:'',
            filter: "",
            datatable: {
                total: 18,
                perPage: 9,
                last_page: 2,
                page: 1,
                columns: [],
                rows: [],
            },
        }
    },
    beforeMount() {
        this.getCharges()
        this.getRoles()
    },
    computed: {
    ...mapState("modPlatformSettings", [
        "roles",
        "charges",
        "charge",
        "scenarios",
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
      'actGetRoles',
      'actCharges',
      'actCharge',
      'actScenariosByLd',
      'actServices',
      'actSaveCharge',
      'actUpdateCharge',
      'actDeleteCharge'
      ]),
        startTipyng(){
            clearTimeout(this.runTime)
        },
        finishTipyng(){
            this.runTime = setTimeout(() => {
                      this.getCharges()
            }, 1500);   
        },
        create(){
            this.training = null,
            this.nameLN = ''
            this.selectedch = {name:'default',pro_line_deals:null,categoria_padre_id:0}
            this.selectedZ = {name:'default',id:null},
            this.selectedR = {name:'default',id:null},
            this.selectedGch =  {name:'Selecciona un grupo de Cargos'}
            this.$root.$emit('bv::show::modal','modal-create-ch')
        },

        nextStep1CH(x){
            let data = {
                        "name" : this.nameLN,
                        "category_type": (this.selectedch.categoria_padre_id == 1? "ld" : "sb"),
                        "pro_category_id": this.selectedch.id,
                        "pro_section_id": this.selectedGch.id,
                        "pro_scene_id":(this.selectedch.categoria_padre_id == 1? this.selectedZ.id : null),
                        "core_role_id": this.selectedR.id,
                        "training":(this.training == 'false'? false : true),
                    }
            switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-create-ch')
                    this.$root.$emit('bv::show::modal','modal-create2-ch')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-create2-ch')
                    this.$root.$emit('bv::show::modal','modal-create-ch')
                    break;
                case 'save':
                    this.actSaveCharge(data).then(() =>{
                            if(this.error.message){
                                this.$root.$emit('bv::hide::modal','modal-create2-ch')
                                this.$root.$emit('bv::show::modal','modal-fail')
                                this.getCharges()
                            }else{
                                this.nameLN = ''
                                this.selectedsc = {name:'default',pro_line_deals:0}
                                this.optionssc=[{ value: null, text: 'Asigna una linea de Negocio' }]
                                this.$root.$emit('bv::hide::modal','modal-create2-ch')
                                this.$root.$emit('bv::show::modal','modal-success')
                                this.getCharges()
                            }
                    
                    })
                    break;
                default:
            }
        },
        loadRows(){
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

        },
        getRoles(){
            this.actGetRoles().then(() => {
                this.roles.forEach(x => {
                    this.optionsR.push({
                        value: {
                            'id':x.id,
                            'name': x.name,
                            },
                        text: x.name
                    })
                })
            })
        },
        getCharges(x){
            this.optionsch = [{ value: {name:'default',pro_line_deals:null,categoria_padre_id:0}, text: 'Asigna una categoria' }]
            this.actServices().then(() => {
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
                },{
                        label: 'Personas que no gana propinas',
                        options: [{
                            value: {
                            'id': null,
                            'name': 'No aplica',
                            'categoria_padre_id':1
                            },
                            text: 'No aplica'
                    }]
                })
            })

            let page = {};
            if(x){
                page = {
                    'page': x,
                    'filter':this.filter
                    };
            }else{
                page = {
                    'page':this.datatable.page,
                    'filter':this.filter
                    };
            }

            this.actCharges(page).then(() => {
                this.loadRows()
                this.charges.data.data.forEach(x =>{
                    if(x.category_type == 'ld'){
                         this.services.line_deal.forEach(y => {
                             if(y.id == x.pro_category_id){
                                 this.datatable.rows.push({
                                 id:x.id,
                                 name:x.name,
                                 category:y.name
                                 })
                             }
                         })
                    }else if(x.category_type == 'sb'){
                         this.services.support_bag.forEach(y => {
                             if(y.id == x.pro_category_id){
                                 this.datatable.rows.push({
                                id:x.id,
                                 name:x.name,
                                 category:y.name
                                 })
                             }
                         })
                    }
                    else if(x.category_type == null){
                                 this.datatable.rows.push({
                                    id:x.id,
                                    name:x.name,
                                    category:'Sin Asignar'
                                 })
                    }
                })
            })
        },
        getScenarios(){
            this.selectedZ = {name:'default',id:null}
            this.optionsZ = [{ value: {name:'default',id:null}, text: 'No aplica' }]
            if(this.selectedch.categoria_padre_id == 1){
                this.actScenariosByLd(this.selectedch.id).then(() => {
                    this.scenarios.data.forEach(x => {
                        this.optionsZ.push(
                            { value: {name:x.name,id:x.id}, text: x.name }
                        )
                    })
                    if(this.charge.pro_scene_id){
                        this.optionsZ.forEach(x => {
                            if(x.value.id == this.charge.pro_scene_id){
                                this.selectedZ = x.value
                            }
                        })
                    }
                })
            }
        },

        editCharge(row){
            this.actCharge(row.id).then(() => {
                this.nameLN = this.charge.name
                this.training = (this.charge.training == 0? 'false' : 'true')
                this.services.section.forEach(x => {
                    if(x.id == this.charge.pro_section_id){
                        this.selectedGch = x
                    }
                })
                if(this.charge.category_type == 'ld'){
                    this.optionsch[1].options.forEach(x => {
                     if(x.value.id == this.charge.pro_category_id){
                         this.selectedch = x.value
                         this.getScenarios()
                     }
                    })
                }else if(this.charge.category_type == 'sb'){
                    this.optionsch[2].options.forEach(x => {
                     if(x.value.id == this.charge.pro_category_id){
                         this.selectedch = x.value
                     }
                    })
                }
                this.optionsR.forEach(x => {
                    if(x.value.id == this.charge.core_role_id){
                        this.selectedR = x.value
                    }
                })
                this.$root.$emit('bv::show::modal','modal-edit-ch')
            })
        },
        nextStep2CH(x){
            let data = {
                        "name" : this.nameLN,
                        "category_type": (this.selectedch.categoria_padre_id == 1? "ld" : "sb"),
                        "pro_category_id": this.selectedch.id,
                        "pro_section_id": this.selectedGch.id,
                        "pro_scene_id":(this.selectedch.categoria_padre_id == 1? this.selectedZ.id : null),
                        "core_role_id": this.selectedR.id,
                        "training":(this.training == 'false'? false : true),
                        "id": this.charge.id
                    }
          switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-edit-ch')
                    this.$root.$emit('bv::show::modal','modal-edit2-ch')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-edit2-ch')
                    this.$root.$emit('bv::hide::modal','modal-delete-ch')
                    this.$root.$emit('bv::show::modal','modal-edit-ch')
                    break;
                case 'edit':                 
                            this.actUpdateCharge(data).then(() =>{
                                console.log(this.error)
                                if(this.error.message){
                                    this.nameLN = ''
                                    this.selectedsc = {name:'default',pro_line_deals:0}
                                    this.$root.$emit('bv::hide::modal','modal-edit2-ch')
                                    this.$root.$emit('bv::show::modal','modal-fail')
                                    this.getCharges()
                                    return                 
                                }else{
                                    this.nameLN = ''
                                    this.selectedsc = {name:'default',pro_line_deals:0}
                                    this.$root.$emit('bv::hide::modal','modal-edit2-ch')
                                    this.$root.$emit('bv::show::modal','modal-success')
                                    this.getCharges()
                                }
                            })
                    break;
                case 'nextD':
                    this.$root.$emit('bv::hide::modal','modal-edit-ch')
                    this.$root.$emit('bv::show::modal','modal-delete-ch')
                    break;
                case 'delete':
                    this.actDeleteCharge(this.charge.id).then(() => {
                        if(this.error.message){
                            this.$root.$emit('bv::hide::modal','modal-delete-ch')
                            this.$root.$emit('bv::show::modal','modal-fail')
                            this.getCharges()
                        }else{
                            this.nameLN = ''
                            this.selectedlb = []
                            this.$root.$emit('bv::hide::modal','modal-delete-ch')
                            this.$root.$emit('bv::show::modal','modal-success')
                            this.getCharges()
                        }
                    })
                    break;
                default:
            }  
        },

        getFilterDp(page = 1){
            /*let data2 = [];
            data2 = {
                    'page':page,
                    };*/
            this.getCharges(page)
        },


    },
}
  
</script>
<style lang="scss">
#charges{
    select.custom-select{
            padding: 10px 10px;
            font-size: 15px;
            height: 50px;
            border-radius: 10px;
        }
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

</style>