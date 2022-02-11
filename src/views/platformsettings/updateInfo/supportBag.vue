<template>
<div id="supportBag" class="col-12 p-0">
    <div class="row-center">
        <div>
            <!-- CREAR -->

            <!-- 1 MODAL CREACIÓN BOLSA DE APOYO -->

        <b-modal id="modal-create-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">agregar bolsa de apoyo</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre de la bolsa de apoyo">
                    <div class="mt-3 px-1 col-12 d-flex">
                        <multiselect v-model="selectedlb" selectLabel="Seleccionar" deselectLabel="Eliminar" placeholder="Asígnale una o varias Líneas de Negocio" label="name" track-by="item" :options="optionslb" :multiple="true" :taggable="true" @tag="addTag"></multiselect>
                    </div>
                
                <!-- VALORES POR PUNTO DE VENTA? -->
                <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                    <span style=" text-align:left">¿La Bolsa de Apoyo tendrá un valor diferenciado por Punto de Venta?</span> 
                </p>
                <b-form-select class="mt-3" v-model="onlyPercent" :options="onlyPercentOptions"></b-form-select>
                <div class="m-0 p-0 col-12" v-if="onlyPercent == false">
                    <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                                <span style=" text-align:left">Selecciona las lineas de negocio con puntaje diferenciado</span> 
                    </p>
                    <div class="mt-3 px-1 col-12 d-flex">
                            <multiselect v-model="selectedlb2" selectLabel="Seleccionar" deselectLabel="Eliminar" placeholder="Asígnale una o varias Líneas de Negocio" label="name" track-by="item" :options="selectedlb" :multiple="true" :taggable="true" @tag="addTag2"></multiselect>
                    </div>
                </div>
                <!-- PUNTOS O PORCENTAJE? -->
                <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                    <span style=" text-align:left">¿La Bolsa de Apoyo se calculara por puntaje en alguna Línea de Negocio?</span> 
                </p>
                <b-form-select class="mt-3" v-model="score" :options="scoreOptions"></b-form-select>
                <div class="m-0 p-0 col-12" v-if="score == false">
                    <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                                <span style=" text-align:left">Selecciona las Línea de Negocio donde se calculara la Bolsa de Apoyo con Puntaje</span> 
                    </p>
                    <div class="mt-3 px-1 col-12 d-flex">
                            <multiselect v-model="selectedlb3" selectLabel="Seleccionar" deselectLabel="Eliminar" placeholder="Asígnale una o varias Líneas de Negocio" label="name" track-by="item" :options="selectedlb" :multiple="true" :taggable="true" @tag="addTag2"></multiselect>
                    </div>
                </div>
                <!-- SUMA LA PROPINA DE LOS PUNTOS DE VENTA? -->
                <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                    <span style=" text-align:left">¿En la Bolsa de Apoyo el puntaje de cada Punto de Venta varía de acuerdo al total de propinas recaudado en toda la Línea de Negocio?</span> 
                </p>
                <b-form-select class="mt-3" v-model="scorePd" :options="scorePdOptions"></b-form-select>
                <div class="m-0 p-0 col-12" v-if="scorePd == false">
                    <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                                <span style=" text-align:left">Selecciona las Líneas de Negocio donde se tendrá en cuenta el total recaudado de sus Puntos de Venta</span> 
                    </p>
                    <div class="mt-3 px-1 col-12 d-flex">
                            <multiselect v-model="selectedlb4" selectLabel="Seleccionar" deselectLabel="Eliminar" placeholder="Asígnale una o varias Líneas de Negocio" label="name" track-by="item" :options="selectedlb" :multiple="true" :taggable="true" @tag="addTag2"></multiselect>
                    </div>
                </div>
                <button :disabled="nameLN === '' || !selectedlb[0] || onlyPercent == null" class="mt-5 col-6 btn btn-outline-success" @click="nextStep1SB('next')">Guardar Cambios</button>
                <button class="regular" @click="$bvModal.hide('modal-create')">Cancelar</button>
            </div>
        </b-modal>

            <!-- 2 MODAL CREACIÓN BOLSA DE APOYO -->

        <b-modal id="modal-create2-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de guardar está Bolsa de Apoyo?</h3>
                <p class="pt-5"><span class="text-uppercase font-weight-bold">{{nameLN}}</span></p>
                <p>Lineas de Negocio: </p> <div v-for="lineB in selectedlb" :key="lineB.item">{{lineB.name}}</div>
                <button class="regular mt-3" @click="nextStep1SB('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep1SB('save')">Guardar Cambios</button>
            </div>
        </b-modal>

            <!-- 3 MODAL CREACIÓN LINEA DE NEGOCIO -- EXITOSO  -->

        <b-modal id="modal-create3-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-create3-sb')">Entendido</button>
            </div>
        </b-modal>

        <!-- 3 MODAL FALLO DE OPERACIÓN -- FALLIDO -->

        <b-modal v-if="error.trace" id="modal-fail-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/close.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
                <p class="pt-5">{{error.trace.message[0]}}</p>
                <button class="mt-2 mb-5 col-6 btn btn-danger" @click="$bvModal.hide('modal-fail-sb')">Entendido</button>
            </div>
        </b-modal>

        <!-- EDITAR/ELIMINAR -->

        <!-- 1 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-edit-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                <h2 class="text-uppercase font-weight-bold">Editar BOLSA DE apoyo</h2>
                <input v-model="nameLN" type="text" class="form-control mt-5 input-vp2" placeholder="Nombre de la bolsa de apoyo">
                    <div class="mt-3 px-1 col-12 d-flex">
                        <multiselect v-model="selectedlb" selectLabel="Seleccionar" deselectLabel="Eliminar" placeholder="Asígnale una o varias Líneas de Negocio" label="name" track-by="item" :options="optionslb" :multiple="true" :taggable="true" @tag="addTag"></multiselect>
                    </div>
                <!-- VALORES POR PUNTO DE VENTA? -->
                <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                    <span style=" text-align:left">¿La Bolsa de Apoyo tendrá un valor diferenciado por Punto de Venta?</span> 
                </p>
                <b-form-select class="mt-3" v-model="onlyPercent" :options="onlyPercentOptions"></b-form-select>
                <div class="m-0 p-0 col-12" v-if="onlyPercent == false">
                    <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                                <span style=" text-align:left">Selecciona las lineas de negocio con puntaje diferenciado</span> 
                    </p>
                    <div class="mt-3 px-1 col-12 d-flex">
                            <multiselect v-model="selectedlb2" selectLabel="Seleccionar" deselectLabel="Eliminar" placeholder="Asígnale una o varias Líneas de Negocio" label="name" track-by="item" :options="selectedlb" :multiple="true" :taggable="true" @tag="addTag2"></multiselect>
                    </div>
                </div>
                <!-- PUNTOS O PORCENTAJE? -->
                <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                    <span style=" text-align:left">¿La Bolsa de Apoyo se calculara por puntaje en alguna Línea de Negocio?</span> 
                </p>
                <b-form-select class="mt-3" v-model="score" :options="scoreOptions"></b-form-select>
                <div class="m-0 p-0 col-12" v-if="score == false">
                    <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                                <span style=" text-align:left">Selecciona las Línea de Negocio donde se calculara la Bolsa de Apoyo con Puntaje</span> 
                    </p>
                    <div class="mt-3 px-1 col-12 d-flex">
                            <multiselect v-model="selectedlb3" selectLabel="Seleccionar" deselectLabel="Eliminar" placeholder="Asígnale una o varias Líneas de Negocio" label="name" track-by="item" :options="selectedlb" :multiple="true" :taggable="true" @tag="addTag2"></multiselect>
                    </div>
                </div>
                <!-- SUMA LA PROPINA DE LOS PUNTOS DE VENTA? -->
                <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                    <span style=" text-align:left">¿En la Bolsa de Apoyo el puntaje de cada Punto de Venta varía de acuerdo al total de propinas recaudado en toda la Línea de Negocio?</span> 
                </p>
                <b-form-select class="mt-3" v-model="scorePd" :options="scorePdOptions"></b-form-select>
                <div class="m-0 p-0 col-12" v-if="scorePd == false">
                    <p class="mt-5 mb-0 fs-6 col-12 p-0" style="font-size:14px">
                                <span style=" text-align:left">Selecciona las Líneas de Negocio donde se tendrá en cuenta el total recaudado de sus Puntos de Venta</span> 
                    </p>
                    <div class="mt-3 px-1 col-12 d-flex">
                            <multiselect v-model="selectedlb4" selectLabel="Seleccionar" deselectLabel="Eliminar" placeholder="Asígnale una o varias Líneas de Negocio" label="name" track-by="item" :options="selectedlb" :multiple="true" :taggable="true" @tag="addTag2"></multiselect>
                    </div>
                </div>
                <button :disabled="checkEdit" class="mt-5 col-6 btn btn-outline-success" @click="nextStep2SB('next')">Guardar Cambios</button>
                <button class="delete" @click="nextStep2SB('nextD')">Borrar Bolsa de Negocio <img src="@/assets/images/icons/delete_trash.svg" alt=""></button>
            </div>
        </b-modal>

        <!-- 2 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-edit2-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de modificar la Bolsa de Apoyo?</h3>
                <p class="pt-5"><span class="text-uppercase font-weight-bold">{{nameLN}}</span></p>
                <p>Lineas de Negocio: </p> <div v-for="lineB in selectedlb" :key="lineB.item">{{lineB.name}}</div>
                <button class="regular mt-3" @click="nextStep2SB('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="nextStep2SB('edit')">Guardar Cambios</button>
            </div>
        </b-modal>

            <!-- 3 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-edit3-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-edit3-sb')">Entendido</button>
            </div>
        </b-modal>

        <!-- 4 MODAL ELIMINAR LINEA DE NEGOCIO -->

       <b-modal id="modal-delete-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/warning.svg" width="15%">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de eliminar la Bolsa ed Apoyo?</h3>
                <p class="pt-5 text-danger">Al confirmar no podrás recuperar los cambios.</p>
                <p class="pt-5"><span class="text-uppercase">{{nameLN}}</span></p>
                <button class="regular mt-3" @click="nextStep2LN('previous')">Seguir Editando</button>
                <button class="mt-2 mb-5 col-6 btn btn-danger" @click="nextStep2SB('delete')">Borrar línea de negocio</button>
            </div>
        </b-modal>

        <!-- 5 MODAL EDICIÓN LINEA DE NEGOCIO -->

        <b-modal id="modal-delete2-sb" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-delete2-sb')">Entendido</button>
            </div>
        </b-modal>
</div>
    </div>
    <div class="row">
        <SelectSettings/>
        <!-- Boton Crear Bolsa de Apoyo -->
        <div class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create new-responsive" @click="create">Agregar Bolsa de Apoyo <span>+</span></button>
        </div>
    </div>
    
    <div  class="row">
        <div class="mt-5" v-if="loading" id="loader"></div>
        <div v-else class="col-md-8 col-sm-12 table-views">
          <div class="table-responsive">
              <div class="t-head">
                  <p>Lista de Bolsas de Apoyo</p>
              </div>
              <div class="px-3">
              <input v-model="datatable.filter" type="text" class="form-control mt-5 input-vp2" placeholder="Buscar bolsa de apoyo">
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
                    <tr @click="editSupportBags(row)">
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
                    <Pagination :data="supportBags.data" :limit="10" @pagination-change-page="getFilterDp"></Pagination>
                </div>
            </div>
          </div>
        </div>
    </div>
</div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import Multiselect from 'vue-multiselect'
import Pagination from "laravel-vue-pagination";
import SelectSettings from "@/components/platformSettings/selectSettings.vue"
export default {
    name: "LineBusiness",
    components: { Multiselect,Pagination , SelectSettings},
    data() {
        return {
            selectedlb:[],
            optionslb:[],
            selectedlb2:[],
            selectedlb3:[],
            selectedlb4:[],
            score:null,
            scoreOptions:[
                {value:null,text:'Selecciona una opción'},
                {value:false,text:'Sí, se calcurará por puntajes'},
                {value:true,text:'No, solo se calculará por porcentaje'}
            ],
            scorePd:null,
            scorePdOptions:[
                {value:null,text:'Selecciona una opción'},
                {value:false,text:'Sí, varia según el total de propinas'},
                {value:true,text:'No, siempre es un puntaje fijo '}
            ],
            onlyPercent:null,
            onlyPercentOptions:[
                {value:null,text:'Selecciona una opción'},
                {value:false,text:'Sí, tendra varios porcentajes'},
                {value:true,text:'No, sólo tendra un porcentaje'}
            ],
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
        "lineDeals",
        "supportBags",
        "supportBag",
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
    'actLineDeals',
      'actSupportBags',
      'actSupportBag',
      'actSaveSupportBag',
      'actUpdateSupportBag',
      'actDeleteSupportBag'
      ]),

    create(){
        this.nameLN = ''
        this.selectedlb = []
        this.selectedlb2 = []
        this.selectedlb3 = []
        this.selectedlb4 = []
        this.onlyPercent = null,
        this.score = null,
        this.scorePd = null
        this.$root.$emit('bv::show::modal','modal-create-sb')
    },

    addTag (newTag) {
      const tag = {
        item: newTag + Math.floor((Math.random() * 10000000)),
        name: newTag,
      }
      this.optionslb.push(tag)
      this.selectedlb.push(tag)
    },

    addTag2 (newTag) {
      const tag = {
        item: newTag + Math.floor((Math.random() * 10000000)),
        name: newTag,
      }
      this.selectedlb.push(tag)
      this.selectedlb2.push(tag)
    },

        nextStep1SB(x){
            let array = []
                this.selectedlb.forEach( x => {
                var value = true
                var value2 = false
                var value3 = false
                var lineBusiness = {}
                    this.selectedlb2.forEach( y => {
                        if(x.item == y.item){
                            value = false
                            return
                        }
                    })
                    this.selectedlb3.forEach( y => {
                        if(x.item == y.item){
                            value2 = true
                            return
                        }
                    })
                    this.selectedlb4.forEach( y => {
                        if(x.item == y.item){
                            value3 = true
                            return
                        }
                    })
                    lineBusiness = {
                        line_deals_id:x.item,
                        only_a_point: value,
                        score: value2,
                        score_point_sale: value3
                    }
                    array.push(lineBusiness)
            })

            let data = {
                        "name" : this.nameLN,
                        "pro_line_deals": array,
                    }
             
            switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-create-sb')
                    this.$root.$emit('bv::show::modal','modal-create2-sb')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-create2-sb')
                    this.$root.$emit('bv::show::modal','modal-create-sb')
                    break;
                case 'save':
                    this.actSaveSupportBag(data).then(() =>{
                        if(this.error.data){
                            this.$root.$emit('bv::hide::modal','modal-create2-sb')
                            this.$root.$emit('bv::show::modal','modal-fail-sb')
                            return                 
                        }else{
                            this.nameLN = ''
                            this.selectedlb =[]
                            this.optionslb = [],
                            this.$root.$emit('bv::hide::modal','modal-create2-sb')
                            this.$root.$emit('bv::show::modal','modal-create3-sb')
                            this.loadRows()
                        }
                        })
                    break;
                default:
            }
        },
        loadRows(){
            this.optionslb = []
            let filter = {
                filter:'filter/'
            }
            this.actLineDeals(filter).then(() => {
                this.lineDeals.data.forEach(x => {
                this.optionslb.push({
                        item: x.id,
                        name: x.name
                    })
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
                        label: "Bolsa de Apoyo",
                        field: "name",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Lineas de Negocio",
                        field: "lineDeals",
                        align: "left",
                        headerClass: "theading",
                        interpolate: true,
                    }
                ];

            let page = [];
            page = {
                    'page':this.datatable.page,
                    };

            this.actSupportBags(page).then(() => {
                if(this.lineDeals.data){
                    this.supportBags.data.data.forEach(x => {
                        var array = x.pro_line_deals.split(",")
                        let lineDeal = ''
                        array.forEach(x => {lineDeal += (x + '<br>')})
                        this.datatable.rows.push({
                                id: x.id,
                                name: x.name,
                                lineDeals: lineDeal,
                                only_percent: x.only_percent
                        })  
                    })
                }      
            })
        },
        editSupportBags(row){
            this.actSupportBag(row.id).then(() => {
                this.selectedlb = []
                this.selectedlb2 = []
                this.selectedlb3 = []
                this.selectedlb4 = []
                this.nameLN = this.supportBag.name
                this.optionslb.forEach(x => {
                    this.supportBag.pro_line_deals.forEach(y => {
                        if(x.item == y.pro_line_deal_id){
                            this.selectedlb.push(x)
                        }
                    })
                })
                this.selectedlb.forEach(x => {
                    this.supportBag.pro_line_deals.forEach(y => {
                        if(x.item == y.pro_line_deal_id && y.only_a_point == 0){
                            this.onlyPercent = false
                            this.selectedlb2.push(x)
                        }
                        if(x.item == y.pro_line_deal_id && y.score == 1){
                            this.score = false
                            this.selectedlb3.push(x)
                        }
                        if(x.item == y.pro_line_deal_id && y.score_point_sale == 1){
                            this.scorePd = false
                            this.selectedlb4.push(x)
                        }
                    })
                })
                this.$root.$emit('bv::show::modal','modal-edit-sb')
            })
        },
        nextStep2SB(x){
            let array = []
            this.selectedlb.forEach( x => {
                var value = true
                var value2 = false
                var value3 = false
                var lineBusiness = {}
                    this.selectedlb2.forEach( y => {
                        if(x.item == y.item){
                            value = false
                            return
                        }
                    })
                    this.selectedlb3.forEach( y => {
                        if(x.item == y.item){
                            value2 = true
                            return
                        }
                    })
                    this.selectedlb4.forEach( y => {
                        if(x.item == y.item){
                            value3 = true
                            return
                        }
                    })
                    lineBusiness = {
                        line_deals_id:x.item,
                        only_a_point: value,
                        score: value2,
                        score_point_sale: value3
                    }
                    array.push(lineBusiness)
            })
            let data = {
                        "name" : this.nameLN,
                        "pro_line_deals": array,
                        "id": this.supportBag.id
                    }
          switch (x) {
                case 'next':
                    this.$root.$emit('bv::hide::modal','modal-edit-sb')
                    this.$root.$emit('bv::show::modal','modal-edit2-sb')
                    break;
                case 'previous':
                    this.$root.$emit('bv::hide::modal','modal-edit2-sb')
                    this.$root.$emit('bv::hide::modal','modal-delete-sb')
                    this.$root.$emit('bv::show::modal','modal-edit-sb')
                    break;
                case 'edit':                 
                            this.actUpdateSupportBag(data).then(() =>{
                                if(this.error.status){
                                    this.nameLN = ''
                                    this.selectedlb = []
                                    this.$root.$emit('bv::hide::modal','modal-edit2-sb')
                                    this.$root.$emit('bv::show::modal','modal-fail-sb')
                                    return                 
                                }else{
                                    this.nameLN = ''
                                    this.selectedlb = []
                                    this.$root.$emit('bv::hide::modal','modal-edit2-sb')
                                    this.$root.$emit('bv::show::modal','modal-edit3-sb')
                                    this.loadRows()
                                }
                            })
                    break;
                case 'nextD':
                    this.$root.$emit('bv::hide::modal','modal-edit-sb')
                    this.$root.$emit('bv::show::modal','modal-delete-sb')
                    break;
                case 'delete':
                    this.actDeleteSupportBag(data.id).then(() => {
                        this.nameLN = ''
                        this.selectedlb = []
                        this.$root.$emit('bv::hide::modal','modal-delete-sb')
                        this.$root.$emit('bv::show::modal','modal-delete2-sb')
                        this.loadRows()
                    }).catch((response) => {
                        this.$root.$emit('bv::hide::modal','modal-delete-sb')
                        this.$root.$emit('bv::show::modal','modal-fail-sb')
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
            this.actSupportBags(data2).then(() =>{
                    this.loadRows()
                })
            },


    },
}
  
</script>
<style src="vue-multiselect/dist/vue-multiselect.min.css"></style>
<style lang="scss">
#supportBag{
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