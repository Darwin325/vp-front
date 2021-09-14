<template>
<div id="employees" class="col-12 p-0">
    <div class="row">
        <div>
            <!-- CREAR -->

            <!-- 1 MODAL CREACIÓN EMPLEADO -->

        <b-modal id="modal-create-em" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">agregar Empleado</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre Completo">
                <b-form-select class="mt-3" v-model="selectedDT" :options="optionsDT"></b-form-select>
                <input v-model="numberDT" type="number" class="form-control mt-3 input-vp2" placeholder="# de Documento">
                <input v-model="email" type="mail" class="form-control mt-3 input-vp2" placeholder="Correo electrónico">
                <b-form-select class="mt-3" v-model="selectedCT" :options="optionsCT"></b-form-select>
                <input v-if="selectedCT.name == 'Directo'" v-model="numberSH" type="number" class="form-control mt-3 input-vp2" placeholder="Sharp ID">
                <b-form-select class="mt-3" v-model="selectedCA" :options="optionsCA" @change="getChargesOrZones"></b-form-select>
                <b-form-select v-if="zonesCheck" class="mt-3" v-model="selectedZ" :options="optionsZ" @change="getPointsSalesbyZone"></b-form-select>
                <b-form-select v-if="pointsSalesCheck" class="mt-3" v-model="selectedPS" :options="optionsPS" @change="getChargesbyPointsSales"></b-form-select>
                <b-form-select v-if="chargesCheck" class="mt-3" v-model="selectedCH" :options="optionsCH"></b-form-select>
                <b-form-select v-if="selectedCH.rol_id == 13" class="mt-3" v-model="selectedLD" :options="optionsLD"></b-form-select>
                <p v-if="error_message" class="alert alert-danger mt-3">{{error.message}}</p>
                <div v-if="loading" class="loaderSmall"></div>
                <button v-else :disabled="
                    nameLN === '' ||
                    email === '' ||  
                    selectedDT == null || 
                    numberDT == '' || 
                    selectedCT.id == null ||
                    (selectedCT.name == 'Directo'? numberSH == '': false) ||
                    selectedCA.name === 'default' ||
                    (zonesCheck? selectedZ.id == null : false) ||
                    (pointsSalesCheck? selectedPS.id == null : false) ||
                    (chargesCheck? selectedCH.id == null : false) ||
                    error_message
                " class="mt-5 col-6 btn btn-outline-success" @click="nextStep1CH('next')">Siguiente</button>
                <button class="regular" @click="$bvModal.hide('modal-create-em')">Cancelar</button>
            </div>
        </b-modal>

            <!-- 1 MODAL CREACIÓN EMPLEADO 2 - INFORMACIÓN BANCARIA -->

        <b-modal id="modal-create2-em" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">información Bancaria</h2>
                <v-select class="mt-3 col-12 p-0" label="name" v-model="selectedBK" :options="lists.banks"/>
                <b-form-select class="mt-3" v-model="selectedAT" :options="optionsAT"></b-form-select>
                <input v-model="numberBA" type="number" class="form-control mt-3 input-vp2" placeholder="# de Cuenta">
                <div v-if="loading" class="loaderSmall"></div>
                <button v-else :disabled="
                    selectedBK == null || 
                    selectedAT.name == null || 
                    numberBA == '' 
                " class="mt-5 col-6 btn btn-outline-success" @click="nextStep1CH('next2')">Guardar</button>
                <button class="regular" @click="nextStep1CH('previous')">Retroceder</button>
            </div>
        </b-modal>

            <!-- 2 MODAL CREACIÓN EMPLEADO -->

        <b-modal v-if="selectedCA.name !== null" id="modal-create3-em" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de guardar este Empleado?</h3>
                <p class="pt-5"><span class="text-uppercase font-weight-bold">{{nameLN}}</span></p>
                <p v-if="selectedCH.training" class="mb-5"><span class="text-uppercase" style="color: #ff6700;">Empleado en entrenamiento</span></p>
                <p style="font-size:16px;"><span class="font-weight-bold">{{selectedDT.name}}: </span>{{numberDT}}</p>
                <p style="font-size:16px;"><span class="font-weight-bold">Correo: </span>{{email}}</p>
                <p style="font-size:16px;"><span class="font-weight-bold">Tipo de Contrato: </span>{{selectedCT.name}}</p>
                <p v-if="numberSH !== ''" style="font-size:16px;"><span class="font-weight-bold">Sharp ID: </span>{{numberSH}}</p>
                <p  style="font-size:16px;"><span class="font-weight-bold">Categoria: </span>{{selectedCA.name}}</p>
                <p v-if="zonesCheck" style="font-size:16px;"><span class="font-weight-bold">Zona: </span>{{selectedZ.name}}</p>
                <p v-if="pointsSalesCheck" style="font-size:16px;"><span class="font-weight-bold">Punto de Venta: </span>{{selectedPS.name}}</p>
                <p v-if="chargesCheck" style="font-size:16px;"><span class="font-weight-bold">Cargo: </span>{{selectedCH.name}}</p>
                <p v-if="selectedBK" style="font-size:16px;"><span class="font-weight-bold">Banco: </span>{{selectedBK.name}}</p>
                <p style="font-size:16px;"><span class="font-weight-bold">{{(selectedAT.name == 'Ahorros'? 'Cuenta de ahorros:' : 'Cuenta Corriente:')}} </span>{{numberBA}}</p>
                <button class="regular mt-3" @click="nextStep1CH('previous2')">Seguir Editando</button>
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

        <b-modal id="modal-edit-em" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">Editar Empleado</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre Completo">
                <b-form-select class="mt-3" v-model="selectedDT" :options="optionsDT"></b-form-select>
                <input v-model="numberDT" type="number" class="form-control mt-3 input-vp2" placeholder="# de Documento">
                <input v-model="email" type="mail" class="form-control mt-3 input-vp2" placeholder="Correo electrónico">
                <b-form-select class="mt-3" v-model="selectedCT" :options="optionsCT"></b-form-select>
                <input v-if="selectedCT.name == 'Directo'" v-model="numberSH" type="number" class="form-control mt-3 input-vp2" placeholder="Sharp ID">
                <b-form-select class="mt-3" v-model="selectedCA" :options="optionsCA" @change="getChargesOrZones"></b-form-select>
                <b-form-select v-if="zonesCheck" class="mt-3" v-model="selectedZ" :options="optionsZ" @change="getPointsSalesbyZone"></b-form-select>
                <b-form-select v-if="pointsSalesCheck" class="mt-3" v-model="selectedPS" :options="optionsPS" @change="getChargesbyPointsSales"></b-form-select>
                <b-form-select v-if="chargesCheck" class="mt-3" v-model="selectedCH" :options="optionsCH"></b-form-select>
                <p v-if="error_message" class="alert alert-danger mt-3">{{error.message}}</p>
                <div v-if="loading" class="loaderSmall"></div>
                <button v-else :disabled="
                    nameLN === '' ||  
                    email === '' ||  
                    selectedDT == null || 
                    numberDT == '' || 
                    selectedCT.id == null ||
                    (selectedCT.name == 'Directo'? numberSH == '': false) ||
                    selectedCA.name === 'default' ||
                    (zonesCheck? selectedZ.id == null : false) ||
                    (pointsSalesCheck? selectedPS.id == null : false) ||
                    (chargesCheck? selectedCH.id == null : false) ||
                    error_message"
                    class="mt-5 col-6 btn btn-outline-success" @click="nextStep2CH('next')">Siguiente</button>
                <button class="delete" @click="nextStep2CH('nextD')">Borrar Empleado <img src="@/assets/images/icons/delete_trash.svg" alt=""></button>
            </div>
        </b-modal>

            <!--  2 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-edit2-em" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">Editar información Bancaria</h2>
                <v-select class="mt-3 col-12 p-0" label="name" v-model="selectedBK" :options="lists.banks"/>
                <b-form-select class="mt-3" v-model="selectedAT" :options="optionsAT"></b-form-select>
                <input v-model="numberBA" type="number" class="form-control mt-3 input-vp2" placeholder="# de Cuenta">
                <div v-if="loading" class="loaderSmall"></div>
                <button v-else :disabled="
                    selectedBK == null || 
                    selectedAT.name == null || 
                    numberBA == '' 
                " class="mt-5 col-6 btn btn-outline-success" @click="nextStep2CH('next2')">Guardar Cambios</button>
                <button class="regular" @click="nextStep2CH('previous')">Volver</button>
            </div>
        </b-modal>

        <!-- 3 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-edit3-em" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de modificar este Empleado?</h3>
                <p class="pt-5"><span class="text-uppercase font-weight-bold">{{nameLN}}</span></p>
                <p v-if="selectedCH.training" class="mb-5"><span class="text-uppercase" style="color: #ff6700;">Empleado en entrenamiento</span></p>
                <p style="font-size:16px;"><span class="font-weight-bold">{{selectedDT.name}}: </span>{{numberDT}}</p>
                <p style="font-size:16px;"><span class="font-weight-bold">Tipo de Contrato: </span>{{selectedCT.name}}</p>
                <p style="font-size:16px;"><span class="font-weight-bold">{{selectedDT.name}}: </span>{{numberDT}}</p>
                <p style="font-size:16px;"><span class="font-weight-bold">Correo: </span>{{email}}</p>
                <p v-if="numberSH !== ''" style="font-size:16px;"><span class="font-weight-bold">Sharp ID: </span>{{numberSH}}</p>
                <p  style="font-size:16px;"><span class="font-weight-bold">Categoria: </span>{{selectedCA.name}}</p>
                <p v-if="zonesCheck" style="font-size:16px;"><span class="font-weight-bold">Zona: </span>{{selectedZ.name}}</p>
                <p v-if="pointsSalesCheck" style="font-size:16px;"><span class="font-weight-bold">Punto de Venta: </span>{{selectedPS.name}}</p>
                <p v-if="chargesCheck" style="font-size:16px;"><span class="font-weight-bold">Cargo: </span>{{selectedCH.name}}</p>
                <p v-if="selectedBK" style="font-size:16px;"><span class="font-weight-bold">Banco: </span>{{selectedBK.name}}</p>
                <p style="font-size:16px;"><span class="font-weight-bold">{{(selectedAT.name == 'Ahorros'? 'Cuenta de ahorros:' : 'Cuenta Corriente:')}} </span>{{numberBA}}</p>
                <button class="regular mt-3" @click="nextStep2CH('previous2')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep2CH('edit')">Guardar Cambios</button>
            </div>
        </b-modal>


        <!-- 4 MODAL ELIMINAR LINEA DE NEGOCIO -->

       <b-modal id="modal-delete-em" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de eliminar el Empleado?</h3>
                <p class="pt-5 text-danger">Al confirmar no podrás recuperar los cambios.</p>
                <p class="pt-5"><span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep2CH('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-danger" @click="nextStep2CH('delete')">Borrar Empleado</button>
            </div>
        </b-modal>

</div>
    </div>
    <div class="row">
        <SelectSettings/>
        <!-- Boton Crear Empleado -->
        <div class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create new-responsive" @click="create">Agregar Empleado <span>+</span></button>
        </div>
    </div>
    <div class="mt-5" v-if="loading" id="loader"></div>
    <div v-else class="row">
        <div  class="col-12 table-views">
          <div>
              <div class="t-head">
                  <p>Lista de Empleados</p>
              </div>
              <div class="px-3">
              <input v-model="datatable.filter" type="text" class="form-control mt-5 input-vp2" placeholder="Buscar Empleado">
              </div>
              <div class="px-3 table-responsive">
                <datatable
                :columns="datatable.columns"
                :data="datatable.rows"
                :filter="datatable.filter"
                :per-page="datatable.perPage"
                :page="datatable.page"
                class="col-12 mt-5"
                >
                <template slot-scope="{ row, columns }">
                    <tr @click="editEmployee(row)">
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
                    <Pagination :data="employees.data" :limit="10" @pagination-change-page="getFilterDp"></Pagination>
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
            selectedCA: {name:'default',id:null,categoria_padre_id:0},
            optionsCA:[{ value: {name:'default',id:null,categoria_padre_id:0}, text: 'Asigna una categoria' }],
            selectedDT: {id:null,name:null},
            optionsDT:[{ value: {id:null,name:null}, text: 'Tipo de documento' }],
            selectedCT: {id:null,name:null},
            optionsCT:[{ value: {id:null,name:null}, text: 'Tipo de contrato' }],
            selectedAT: {id:null,name:null},
            optionsAT:[{ value: {id:null,name:null}, text: 'Tipo de cuenta' }],
            selectedZ: {name:'default',id:null},
            optionsZ:[{ value: {name:'default',id:null}, text: 'Asigna una Zona' }],
            selectedPS: {name:'default',id:null},
            optionsPS: [{ value: {name:'default',id:null}, text: 'Asigna un Punto de Venta' }],
            selectedCH: {name:'default',id:null,rol_id:null,training:null},
            optionsCH: [{ value: {name:'default',id:null,rol_id:null,training:null}, text: 'Asigna un Cargo' }],
            selectedBK: {name:'Selecciona un Banco'},
            selectedLD: {id:null,name:null},
            optionsLD:[{ value: {id:null,name:null}, text: 'Selecciona una linea de Negocio' }],
            pointsSalesCheck:false,
            zonesCheck:false,
            chargesCheck:false,
            error_message:false,
            indexRow:0,
            nameLN:'',
            email:'',
            numberDT:'',
            numberSH:'',
            numberBA:'',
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
        this.getLists()
        this.getCategorys()
        this.getEmployees()
    },
    computed: {
    ...mapState("modPlatformSettings", [
        "employees",
        "employee",
        "pointsSales",
        "lists",
        "charges",
        "zones",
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
      'actGetEmployees',
      'actGetEmployee',
      'actGetLists',
      'actEmployee',
      'actGetCustomList',
      'actPointsSalesByZone',
      'actServices',
      'actChargesByPointSales',
      'actSaveEmployee',
      'actActEmployee',
      'actDelEmployee',
      'actGetZonesByLB'
      ]),
        resetValues(){
            this.selectedCA= {name:'default',id:null,categoria_padre_id:0},
            this.selectedDT= {id:null,name:null}
            this.selectedCT= {id:null,name:null}
            this.selectedAT= {id:null,name:null}
            this.selectedZ= {name:'default',id:null}
            this.selectedPS= {name:'default',id:null}
            this.selectedCH= {name:'default',id:null,rol_id:null,training:null}
            this.selectedBK= {name:'Selecciona un Banco'}
            this.pointsSalesCheck=false
            this.zonesCheck=false
            this.chargesCheck=false
            this.error_message=false
            this.indexRow=0
            this.nameLN =''
            this.email = ''
            this.numberDT=''
            this.numberSH=''
            this.numberBA=''
            this.modalCreateNew=''
        },

        create(){
            this.resetValues()
            this.$root.$emit('bv::show::modal','modal-create-em')
        },

        nextStep1CH(x){
            let data = {
                            "name": this.nameLN,
                            "email":this.email,
                            "document_type_id": this.selectedDT.id,
                            "cc": this.numberDT,
                            "type_contract_id": this.selectedCT.id,
                            "sharp_id": (this.numberSH !== ''? this.numberSH : null),
                            "category_type": (this.selectedCA.categoria_padre_id == 1? "ld" : "sb"),
                            "pro_category_type_id": this.selectedCA.id,
                            "pro_zone_id": this.selectedZ.id,
                            "pro_point_sale_id": this.selectedPS.id,
                            "bank_id": this.selectedBK.id,
                            "account_type_id": this.selectedAT.id,
                            "account_number": this.numberBA,
                            "position_id":this.selectedCH.id
                    }
            switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-create-em')
                    this.$root.$emit('bv::show::modal','modal-create2-em')
                    break;
                case 'next2':
                    this.$root.$emit('bv::hide::modal','modal-create2-em')
                    this.$root.$emit('bv::show::modal','modal-create3-em')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-create2-em')
                    this.$root.$emit('bv::show::modal','modal-create-em')
                    break;
                case 'previous2':
                    this.$root.$emit('bv::hide::modal','modal-create3-em')
                    this.$root.$emit('bv::show::modal','modal-create2-em')
                    break;
                case 'save':
                    this.actSaveEmployee(data).then(() =>{
                            if(this.error.message){
                                this.$root.$emit('bv::hide::modal','modal-create3-em')
                                this.$root.$emit('bv::show::modal','modal-fail')
                                this.getEmployees()
                                this.resetValues()
                            }else{
                                this.$root.$emit('bv::hide::modal','modal-create3-em')
                                this.$root.$emit('bv::show::modal','modal-success')
                                this.getEmployees()
                                this.resetValues()
                            }
                    
                    })
                    break;
                default:
            }
        },
        loadRows(){
            this.optionsCA = [{ value: {name:'default',id:null,categoria_padre_id:0}, text: 'Asigna una categoria' }]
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
                this.optionsCA.push({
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
                        label: "Nombre",
                        field: "name",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Documento",
                        field: "document",
                        align: "left",
                        headerClass: "theading",
                        interpolate: true,
                    },
                    {
                        label: "Contrato",
                        field: "contract",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Categoría",
                        field: "category",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "PDV",
                        field: "point_sales",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Cargo",
                        field: "charge",
                        align: "left",
                        headerClass: "theading",
                    }
                    
                ];

        },
        getEmployees(x){
            let page = {};
            if(x){
                page = x
            }else{
                page = {
                    'page':this.datatable.page,
                    };
            }

            this.actGetEmployees(page).then(() => {
                this.loadRows()  
                this.employees.data.data.forEach(x=>{
                    this.datatable.rows.push({
                        id:x.id,
                        name:x.name,
                        document: x.document_number,
                        contract: x.contract,
                        category: x.category,
                        point_sales: x.point_sale,
                        charge: x.charge
                    })
                })
            })
        },
        getLists(){
            this.actGetLists().then(() =>{
                    this.optionsDT = [{ value: {id:null,name:null}, text: 'Tipo de documento' }]
                    this.optionsCT =[{ value: {id:null,name:null}, text: 'Tipo de contrato' }]
                    this.lists.documents_type.forEach(x =>{
                        this.optionsDT.push({
                            value: {
                                id:x.id,
                                name:x.name
                            }, 
                            text: x.name
                        })
                    })
                    this.lists.types_contract.forEach(x =>{
                        this.optionsCT.push({
                            value: {id:x.id,name:x.name}, 
                            text: x.name
                        })
                    })
                    this.lists.accounts_type.forEach(x =>{
                        this.optionsAT.push({
                            value: {id:x.id,name:x.name}, 
                            text: x.name
                        })
                    })
                })
        },
        getCategorys(){
            this.actServices(() => {
                 this.employees.data.data.forEach(x =>{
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
                 })
            })
        },

        // Evalua si la linea de negocio tiene o no zonas, para asi mismo devolver Puntos de ventas o Zonas

        getChargesOrZones(){
            let data = {
                'category_type':(this.selectedCA.categoria_padre_id == 1? "ld" : "sb"),
                'pro_category_id':this.selectedCA.id
            }
            this.actGetCustomList(data).then(() => {
                this.zonesCheck=false
                this.pointsSalesCheck = false
                this.chargesCheck = false
                this.error_message = false
                if(this.zones[0]){
                    this.selectedZ = {name:'default',id:null}
                    this.optionsZ = [{ value: {name:'default',id:null}, text: 'Asigna una Zona' }]
                        this.zones.forEach(x => {
                            this.optionsZ.push(
                                { value: {name:x.name,id:x.id}, text: x.name }
                                )
                            })
                    this.zonesCheck=true

                    // Si el empleado se esta editando  -- Asigna el valor que trae desde el servico

                    if(this.employee.pro_zone_id !== null){
                        this.optionsZ.forEach( x=>{
                            if(x.value.id == this.employee.pro_zone_id){
                                this.selectedZ = x.value
                                this.getPointsSalesbyZone()
                            }
                        })
                    }
                        
                }else if(this.charges[0] && this.pointsSales[0]){
                    this.selectedCH = {name:'default',id:null,rol_id:null,training:null},
                    this.optionsCH = [{ value: {name:'default',id:null,rol_id:null,training:null}, text: 'Asigna un Cargo' }]
                        this.charges.forEach(x => {
                            this.optionsCH.push(
                                { value: {name:x.name,id:x.id,rol_id:x.core_role_id,training:x.training}, text: x.name }
                                )
                            })
                    this.chargesCheck = true

                    // Si el empleado se esta editando  -- Asigna el valor que trae desde el servico

                    if(this.employee.position_id){
                        this.optionsCH.forEach( x=>{
                            if(x.value.id == this.employee.position_id){
                                this.selectedCH = x.value
                            }
                        })
                    }

                    this.selectedPS = {name:'default',id:null}
                    this.optionsPS = [{ value: {name:'default',id:null}, text: 'Asigna un Punto de Venta' }]
                        this.pointsSales.forEach(x => {
                            this.optionsPS.push(
                                { value: {name:x.name,id:x.id}, text: x.name }
                                )
                            })
                   this.pointsSalesCheck = true

                   // Si el empleado se esta editando  -- Asigna el valor que trae desde el servico

                    if(this.employee.pro_point_sale_id){
                        this.optionsPS.forEach( x=>{
                            if(x.value.id == this.employee.pro_point_sale_id){
                                this.selectedPS = x.value
                            }
                        })
                    }
                }else if(this.charges[0]){
                     this.selectedCH = {name:'default',id:null,rol_id:null,training:null},
                    this.optionsCH = [{ value: {name:'default',id:null,rol_id:null,training:null}, text: 'Asigna un Cargo' }]
                        this.charges.forEach(x => {
                            this.optionsCH.push(
                                { value: {name:x.name,id:x.id,rol_id:x.core_role_id,training:x.training}, text: x.name }
                                )
                            })
                    this.chargesCheck = true

                    // Si el empleado se esta editando  -- Asigna el valor que trae desde el servico

                    if(this.employee.position_id){
                        this.optionsCH.forEach( x=>{
                            if(x.value.id == this.employee.position_id){
                                this.selectedCH = x.value
                            }
                        })
                    }
                }
            })
        },    
        getPointsSalesbyZone(){
            this.actPointsSalesByZone(this.selectedZ.id).then(() => {
                this.chargesCheck = false
                this.pointsSalesCheck = false
                this.error_message = false
                if(this.pointsSales.data){
                    this.selectedPS = {name:'default',id:null}
                    this.optionsPS = [{ value: {name:'default',id:null}, text: 'Asigna un Punto de Venta' }]
                        this.pointsSales.data.forEach(x => {
                            this.optionsPS.push(
                                { value: {name:x.name,id:x.id}, text: x.name }
                                )
                            })
                        this.pointsSalesCheck = true

                        // Si el empleado se esta editando  -- Asigna el valor que trae desde el servico

                    if(this.employee.pro_point_sale_id){
                        this.optionsPS.forEach( x=>{
                            if(x.value.id == this.employee.pro_point_sale_id){
                                this.selectedPS = x.value
                                this.getChargesbyPointsSales()
                            }
                        })
                    }

                        
                }
            })
        },
        getChargesbyPointsSales(){
            if(this.zones[0]){
            this.actChargesByPointSales(this.selectedPS.id).then(() => {
                this.chargesCheck = false
                this.error_message = false
                if(this.charges.data){
                    this.selectedCH = {name:'default',id:null,rol_id:null,training:null},
                    this.optionsCH = [{ value: {name:'default',id:null,rol_id:null,training:null}, text: 'Asigna un Cargo' }]
                        this.charges.data.forEach(x => {
                            this.optionsCH.push(
                                { value: {name:x.name,id:x.id,rol_id:x.core_role_id,training:x.training}, text: x.name }
                                )
                            })
                        this.chargesCheck = true

                        // Si el empleado se esta editando  -- Asigna el valor que trae desde el servico

                        if(this.employee.position_id){
                            this.optionsCH.forEach( x=>{
                                if(x.value.id == this.employee.position_id){
                                    this.selectedCH = x.value
                                }
                            })
                        }
                }else{
                    this.error_message = true
                }
            })
            }
        },
        editEmployee(row){
            this.resetValues()
            this.actGetEmployee(row.id).then(() => {
                this.email = this.employee.email
                this.nameLN = this.employee.name
                this.numberDT=this.employee.cc
                this.numberSH = (this.employee.sharp_id == null? '' : this.employee.sharp_id)
                this.numberBA = this.employee.account_number
                if(this.employee.category_type == 'ld'){
                    this.optionsCA[1].options.forEach(x => {
                    if(x.value.id == this.employee.pro_category_type_id){
                        this.selectedCA= x.value
                        this.getChargesOrZones()
                        }
                    })
                }else{
                    this.optionsCA[2].options.forEach(x => {
                    if(x.value.id == this.employee.pro_category_type_id){
                        this.selectedCA= x.value
                        this.getChargesOrZones()
                        }
                    })
                }
                
                this.optionsDT.forEach(x =>{

                    if(x.value.id == this.employee.document_type_id){
                        this.selectedDT = x.value
                    }
                })

                this.optionsCT.forEach(x =>{
                    if(x.value.id == this.employee.type_contract_id){
                        this.selectedCT = x.value
                    }
                })

                this.optionsAT.forEach(x =>{
                    if(x.value.id == this.employee.account_type_id){
                        this.selectedAT = x.value
                    }
                })

                this.lists.banks.forEach(x =>{
                    if(x.id == this.employee.bank_id){
                        this.selectedBK = x
                    }
                })
                this.$root.$emit('bv::show::modal','modal-edit-em')
            })
        },
        nextStep2CH(x){
            let data = {
                "name": this.nameLN,
                "email":this.email,
                "document_type_id": this.selectedDT.id,
                "cc": this.numberDT,
                "type_contract_id": this.selectedCT.id,
                "sharp_id": (this.numberSH !== ''? this.numberSH : null),
                "category_type": (this.selectedCA.categoria_padre_id == 1? "ld" : "sb"),
                "pro_category_type_id": this.selectedCA.id,
                "pro_zone_id": this.selectedZ.id,
                "pro_point_sale_id": this.selectedPS.id,
                "bank_id": this.selectedBK.id,
                "account_type_id": this.selectedAT.id,
                "account_number": this.numberBA,
                "position_id":this.selectedCH.id,
                "id": this.employee.id
                    }
          switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-edit-em')
                    this.$root.$emit('bv::show::modal','modal-edit2-em')
                    break;
                case 'next2':
                    this.$root.$emit('bv::hide::modal','modal-edit2-em')
                    this.$root.$emit('bv::show::modal','modal-edit3-em')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-edit2-em')
                    this.$root.$emit('bv::hide::modal','modal-delete-em')
                    this.$root.$emit('bv::show::modal','modal-edit-em')
                    break;
                case 'previous2':
                    this.$root.$emit('bv::hide::modal','modal-edit3-em')
                    this.$root.$emit('bv::show::modal','modal-edit2-em')
                    break;
                case 'edit':                 
                            this.actActEmployee(data).then(() =>{
                                if(this.error.message){
                                    this.resetValues()
                                    this.$root.$emit('bv::hide::modal','modal-edit3-em')
                                    this.$root.$emit('bv::show::modal','modal-fail')
                                    this.getEmployees()
                                    return                 
                                }else{
                                    this.resetValues()
                                    this.$root.$emit('bv::hide::modal','modal-edit3-em')
                                    this.$root.$emit('bv::show::modal','modal-success')
                                    this.getEmployees()
                                }
                            })
                    break;
                case 'nextD':
                    this.$root.$emit('bv::hide::modal','modal-edit-em')
                    this.$root.$emit('bv::show::modal','modal-delete-em')
                    break;
                case 'delete':
                    this.actDelEmployee(data.id).then(() => {
                        if(this.error.message){
                            this.resetValues()
                            this.$root.$emit('bv::hide::modal','modal-delete-em')
                            this.$root.$emit('bv::show::modal','modal-fail')
                            this.getEmployees()
                        }else{
                            this.resetValues()
                            this.$root.$emit('bv::hide::modal','modal-delete-em')
                            this.$root.$emit('bv::show::modal','modal-success')
                            this.getEmployees()
                        }
                    })
                    break;
                default:
            }  
        },

        getFilterDp(page = 1){
            let data2 = [];
            data2 = {
                    'page':page,
                    };
            this.getEmployees(data2)
        },


    },
}
  
</script>
<style lang="scss">
#employees{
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