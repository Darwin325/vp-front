<template>
<div id="updatePoints" class="col-12 p-0">
    <div class="row d-flex justify-content-between">
        <b-form-select class="col-md-4 col-sm-12 mt-4" v-model="selectLineDeal" :options="optionsLineDeals" @change="getInfo"></b-form-select>
        <button class="col-md-7 col-sm-12 regular text-left" @click="getHistory()">
            <img class="centerImg1 mr-3" src="@/assets/images/icons/eye.svg" width="20px">Ver historial de modificaciones
            </button>
    </div>

    <!-- Ninguna opción Seleccionada -->
    <div class="mt-5" v-if="loading" id="loader"></div>

    <div v-if="selectLineDeal == null && !loading" class="mt-5 px-4 row col-12">
    <p class="alert alert-warning col-12" role="alert">Aún no has elegido una línea de negocio</p>
    <div class="row col-12 d-flex justify-content-center">
        <img src="@/assets/images/platformSettings/undraw_Dropdown_menu_re_jqqs 1.svg" alt="" class="col-5 mt-5">
    </div>
    </div>

    <div v-if="selectLineDeal !== null && !loading" class="row pt-5 d-flex justify-content-between">

        <!-- Cargos/Escenarios --Bolsas de apoyo -->
        <div v-if="!loading" class="col-md-4 col-sm-12">
            <p class="choose">Escoge alguna de estas opciones:</p>
            <div v-for="item in itemsLineDeal" :key="item.id" class="d-flex col-12 p-0">
                <div class="item col-lg-12 col-sm-6" :class="{ item_actived: item_actived === item.id }" @click="pointsTable(item)">
                    <h3>{{item.type}}</h3>
                    <p v-if="item.name !== ''">{{item.name}}</p>
                </div>
            </div>
        </div>

        <div v-if="loading2" class="col-7">
            <div class="mt-5 " v-if="loading2" id="loader2"></div>
        </div>
        
        <!-- Tabla cargos --> 
         <div v-if="checkCharges && !loading2" class="table-responsive col-md-7 col-sm-12 table-views">
              <div class="t-head">
                  <p>Lista de Cargos por {{contentTableEmployees.name}}</p>
              </div>
              <div class="px-3 mb-5">
              <input v-model="datatable.filter" type="text" class="form-control mt-5 input-vp2" placeholder="Buscar Cargo"  @keyup="finishTipyng()">
              </div>
              <p v-if="contentTableEmployees.charges.length == 0" class="choose ml-4">No hay cargos asignados a esta bolsa de apoyo</p>
              <div data-spy="scroll" class="info-container">
                  <div v-for="category in contentTableEmployees.charges" :key="category.id">
                        <b-button v-b-toggle="category.name_category" class="col-12 buttonColapse d-flex align-items-center">
                            <div class="textButtonColapse col-3 d-flex align-items-center justify-content-between">
                                <p class="m-0 pr-2">{{category.name_category}}</p>
                                <img class="centerImg1 arrow" src="@/assets/images/icons/keyboard_arrow.svg" width="15px">
                            </div>
                            <div class="restOfButton col-9"></div>
                        </b-button>
                        <b-collapse visible :id="category.name_category">
                                <div v-for="charge in category.charges" :key="charge.id">
                                    <div class="charge d-flex align-items-center justify-content-between" v-if="(datatable.filter !== '')?(charge.name.match(datatable.filter) ==  null)?false:true:true" @click="openModals(charge)">
                                        <p>{{charge.name}}</p> 
                                        <span v-if="charge.points == 0" class="icon-plus"></span>
                                        <div v-else class="d-flex align-items-center">
                                            <p class="m-0 pr-2 points">{{charge.points}}</p><img class="centerImg1" src="@/assets/images/icons/check_circle_24px.svg" width="15px">
                                        </div>
                                    </div>
                                </div>
                        </b-collapse>
                    </div>
              </div>
         </div>

         <!-- Tabla Bolsas de apoyo --> 
         <div data-spy="scroll" v-if="checkSupportBags && !loading2" class="table-responsive col-md-7 col-sm-12 table-views">
              <div class="t-head">
                  <p>Bolsa de apoyo - {{supportBag2.name}}</p>
              </div>
              <div class="px-3 mb-5">
                <input v-model="filterBolsa" type="text" class="form-control mt-5 input-vp2" placeholder="Buscar bolsa de apoyo"  @keyup="finishTipyngBolsa()">
              </div>
             <div data-spy="scroll" class="info-container"> 
              <div v-for="item in contentTableSB" :key="item.id">
                    <div class="charge d-flex align-items-center justify-content-between" @click="openModals(item)"  v-if="(filterBolsa !== '')?(item.name.match(filterBolsa) ==  null)?false:true:true">
                        <p>{{item.name}}</p> 
                        <span v-if="item.points == 0" class="icon-plus"></span>
                        <div v-else class="d-flex align-items-center">
                                    <p class="m-0 pr-2 points">{{item.points}}</p><img class="centerImg1" src="@/assets/images/icons/check_circle_24px.svg" width="15px">
                        </div>
                    </div>
              </div>
             </div>
         </div>
 </div> 
        <!-- Modal de Inicio -->
        
        <b-modal id="modal-points" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center modal-vp2">
                <h3 class="pt-5 font-weight-bold">{{type.name}} - {{modal.name}}</h3>
                <input v-model="modal.points" type="number" class="form-control mt-3 input-vp2" placeholder="Puntaje">
                <button class="regular mt-3" @click="$bvModal.hide('modal-points')">Cancelar</button>
                <button class="mt-2 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-points'), $bvModal.show('modal-points2')">Guardar Cambios</button>
            </div>
        </b-modal>

        <!-- Modal de Confirmación -->
        
        <b-modal id="modal-points2" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center modal-vp2">
                <h3 class="pt-5 font-weight-bold">¿Estás seguro de modificar este Puntaje?</h3>
                <p class="pt-5 mb-2">{{type.name}} - {{modal.name}}</p>
                <p style="font-size:16px;"><span class="font-weight-bold">Puntaje: </span>{{modal.points}}</p>
                <button class="mt-5 col-6 btn btn-success" @click="$bvModal.hide('modal-points2'),savePoints()">Guardar Cambios</button>
                <button class="regular mt-3 mb-5" @click="$bvModal.hide('modal-points2'),$bvModal.show('modal-points')">Volver</button>
            </div>
        </b-modal>

            <!-- MODAL EXITOSO  -->

         <b-modal id="modal-success" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center modal-vp2">
                 <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
                <p class="pt-5">{{message.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-success')">Entendido</button>
            </div>
        </b-modal>

        <!-- MODAL FALLIDO -->

        <b-modal v-if="error.message" id="modal-fail" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center modal-vp2">
                 <img class="centerImg1" src="@/assets/images/icons/close.svg" width="20%">
                <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
                <p class="pt-5">{{error.message}}</p>
                <button class="mt-5 mb-5 col-6 btn btn-danger" @click="$bvModal.hide('modal-fail')">Entendido</button>
            </div>
        </b-modal>

        <!-- Modal Historial -->
        
        <b-modal size='xl' id="modification-history" hide-footer centered>
            <div class="col-12 d-flex flex-column align-items-center modal-vp2">
                <h3 class="font-weight-bold">
                    <img class="centerImg1 mr-3" src="@/assets/images/icons/blue-eye.svg" width="33px">Historial de modificaciones realizadas
                </h3>

                <div v-if="loading2" class="col-12">
                    <div class="mt-5" v-if="loading2" id="loader2"></div>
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
                        <Pagination :data="history" :limit="10" @pagination-change-page="getHistory"></Pagination>
                    </div>
                </div>
                <button class="mt-2 mb-5 col-3 btn btn-success" @click="$bvModal.hide('modal-points'), $bvModal.hide('modification-history')">Entendido</button>
            </div>
        </b-modal>
</div>
</template>

<script>
import { mapActions, mapState } from "vuex";
import Pagination from "laravel-vue-pagination";

export default {
    name: "updatePoints",
    components: { Pagination },
    data() {
        return {
            item_actived: "false",
            arrow:true,
            type:{},
            modal:{},
            scenario:0,
            selectLineDeal:null,
            optionsLineDeals:[{value:null,text:'Seleccione una Categoria'}],
            itemsLineDeal:[],
            contentTableSB:[],
            contentTableEmployees:{},
            chargesLineDeal:[],
            supportBag2:{},
            checkCharges : false,
            checkScenarios : false,
            checkSupportBags : false,
            datatable: {
                total: 18,
                perPage: 20,
                columns: [],
                rows: [],
                filter: '',
                page: 1,
            },
            filterBolsa: ''
        }
    },
    beforeMount(){
        this.getLineDeals()
    },
    computed: {
    ...mapState("modPlatformSettings", [
        "lineDeals",
        "lineDealInfo",
        "supportBags",
        "supportBag",
        "loading",
        "loading2",
        "scenarios",
        "error",
        "message",
        "history"
      ]),
    },
    methods: {
    ...mapActions("modPlatformSettings", [
        'actLineDeals',
        'actGetInfoLineDeal',
        'actGetAllSupportBags',
        'actGetInfoBySupportBag',
        'actGetChargesBySupportBag',
        'actGetInfoByScenario',
        'actSavePoints',
        'actGetModificationHistory'
    ]),

    getHistory(page = 1){
            let data2 = [];
            data2 = {
                    'page':page,
                    };
            this.$root.$emit('bv::show::modal','modification-history')
            this.actGetModificationHistory(data2).then(() =>{
               this.datatable.columns =  [
                    {
                        label: "Mánager",
                        field: "name",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Tipo de modificación",
                        field: "modification_type",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Origen",
                        field: "description",
                        align: "left",
                        headerClass: "theading",
                    },
                    {
                        label: "Fecha y hora",
                        field: "date",
                        align: "left",
                        headerClass: "theading",
                    }
                    
                ];
                this.datatable.rows = []
                this.history.data.forEach(x=>{
                    this.datatable.rows.push({
                        name:x.name,
                        modification_type: x.modification_type,
                        description: x.description,
                        date: x.date,
                    })
                })
            })
    },

    getLineDeals(){
        let data = {
                    'page':1,
                    };
        this.actLineDeals(data).then(() => {
            var optionsLB = []
            this.lineDeals.data.data.forEach(x => {
                optionsLB.push({
                    value:x.id,
                    text:x.name
                })
            });
            this.optionsLineDeals.push(
                {
                    label: 'Lineas de Negocio',
                    options: optionsLB
                },
                {
                    label: 'Bolsas de Apoyo',
                    options:[{value:'bs',text:'Bolsas de Apoyo'}]
                }
            )
        })
    },
    getInfo(){
        this.checkCharges = false
        this.checkScenarios = false
        this.checkSupportBags = false
        this.itemsLineDeal = []
        if(this.selectLineDeal !== null){
            if(this.selectLineDeal == 'bs'){
                this.actGetAllSupportBags().then(() => {
                this.supportBags.forEach(x =>{
                    this.itemsLineDeal.push({
                        type:'Bolsa de Apoyo',
                        name: x.name,
                        id: x.id
                    })
                })
                    
                })
            }else{
               this.actGetInfoLineDeal(this.selectLineDeal).then(() => {
                if(this.lineDealInfo.scenarios){
                    this.lineDealInfo.scenarios_data.forEach(x =>{
                        this.itemsLineDeal.push({
                            type:'Escenario',
                            name: x.name,
                            id: x.id
                        })
                    })
                }else{
                    this.itemsLineDeal.push({
                            type:'Cargos',
                            name: '',
                            id:''
                        })
                }
                this.lineDealInfo.support_bags.forEach(x =>{
                        this.itemsLineDeal.push({
                            type:'Bolsa de Apoyo',
                            name: x.name,
                            id: x.id
                        })
                })
                
            }) 
            }
        }
    },
    pointsTable(x){
        let ids = {
                    'lb':this.selectLineDeal,
                    'sb':x.id
                }
        this.checkCharges = false
        this.checkScenarios = false
        this.checkSupportBags = false
        this.contentTableSB = []
        this.item_actived = x.id;
        switch (x.type) {
            case 'Cargos':
                this.type = {
                    name:'Cargo',
                    id:1                 
                }
                this.contentTableEmployees = {
                    name: x.name,
                    charges:this.lineDealInfo.charges,
                }
                this.checkCharges = true
                break;
            case 'Bolsa de Apoyo':
                this.supportBag2 = {
                        name:x.name,
                        id:x.id
                }
                if(this.selectLineDeal == 'bs'){
                    this.actGetChargesBySupportBag(x.id).then(() =>{
                        this.type = {
                            name:'Cargo',
                            id:5
                        }
                        this.contentTableEmployees = {
                            name: x.name,
                            charges:this.supportBag.data,
                        }
                        this.checkCharges = true
                    })
                }else{
                    this.actGetInfoBySupportBag(ids).then(() => {
                    if(!this.supportBag.points_sale){
                        this.type = {
                            name:'Punto de venta',
                            id:4
                        }
                        this.supportBag.data_points_sale.forEach(y => {
                            this.contentTableSB.push({
                                name:y.name,
                                points: y.points,
                                id:y.id
                            })
                        })
                    }else{
                        this.type = {
                            name:'Bolsa de Apoyo',
                            id:2
                        }
                        this.contentTableSB.push({
                            name:x.name,
                            points: this.supportBag.points
                        })
                    }
                    this.checkSupportBags = true 
                    
                    })
                }
                
                break;
            case 'Escenario':
                this.type = {
                        name:'Cargo',
                        id:3
                }
                this.scenario = x.id
                this.actGetInfoByScenario(x.id).then(()=>{
                    this.contentTableEmployees = {
                        name: x.name,
                        charges:this.scenarios.charges
                    }
                    this.checkCharges = true
                })
                break;
        default:
        }
    },
    openModals(x){
        this.modal = {
            name:x.name,
            points:x.points == 0 ? '' : x.points,
            id:x.id
        }
        this.$root.$emit('bv::show::modal','modal-points')
    },
    savePoints(){
        let data = {}
        switch (this.type.id){
            case 1:
                data = {
                    type:this.type.id,
                    pro_position_id: this.modal.id,
                    pro_line_deal_id: this.selectLineDeal,
                    points: this.modal.points
                }
            break;
            case 2:
                data = {
                    type:this.type.id,
                    pro_support_bag_id: this.supportBag2.id,
                    pro_line_deal_id: this.selectLineDeal,
                    points: this.modal.points
                }
            break;
            case 3:
                data = {
                    type:this.type.id,
                    pro_scene_id: this.scenario,
                    position_id: this.modal.id,
                    points: this.modal.points
                }
            break;
            case 4:
                data = {
                    type:this.type.id,
                    pro_support_bag_id: this.supportBag2.id,
                    pro_point_sale_id: this.modal.id,
                    points: this.modal.points
                }
            break;
            case 5:
                data = {
                    type:this.type.id,
                    pro_support_bag_id: this.supportBag2.id,
                    pro_position_id: this.modal.id,
                    points: this.modal.points
                }
            break;
        }
        this.actSavePoints(data).then(() =>{
            if(this.error.message){
                this.$root.$emit('bv::hide::modal','modal-points2')
                this.$root.$emit('bv::show::modal','modal-fail')
                this.getInfo()
                return                 
            }else{
                this.$root.$emit('bv::hide::modal','modal-points2')
                this.$root.$emit('bv::show::modal','modal-success')
                this.getInfo()
            }
        })
    },


  finishTipyng(){
      clearTimeout(this.runTime);
      this.runTime = setTimeout(() => {
        this.getFilterDp(1)
      }, 1500);   
    },

    finishTipyngBolsa(){
      clearTimeout(this.runTime);
      this.runTime = setTimeout(() => {
        this.getFilterDpBolsa()
      }, 1500);   
    },

    getFilterDpBolsa(){
      if(this.datatable.filter !== ''){
           this.checkCharges = false      
            //alert(this.datatable.filter);
            this.contentTableEmployees = {
                        name:this.datatable.filter,
                        charges:this.lineDealInfo.charges,
                    }
            this.checkCharges = true
      }
    },
   

  getFilterDp(){
      if(this.datatable.filter !== ''){
           this.checkCharges = false      
           //alert(this.datatable.filter);
        this.contentTableEmployees = {
                    name:this.datatable.filter,
                    charges:this.lineDealInfo.charges,
                }
                this.checkCharges = true
        

      }
    }


    },
}

</script>

<style lang="scss">
#updatePoints{
    .custom-select{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;
    }
    .choose{
        color:#454545;
        font-family: Open Sans;
        font-style: italic;
        font-weight: normal;
        font-size: 15px;
    }
    .item{
        cursor: pointer;
        display: flex;
        height: 90px;
        flex-direction: column;
        justify-content: center;
        padding-left: 10px;
        border-left: 4px solid white;
        border-bottom: 1px solid #E9ECEE;
        h3{
            font-weight: 500;
            font-size: 18px;
        }
        p{
            font-size: 14px;
            font-weight: 300;
            margin: 0;
        }
    }
    .item:hover, .item_actived{
        background: #2698870F;
        border-left: 4px solid #1C6776;
    }
    #loader2 {
            position: absolute;
            z-index: 1;
            top:30%;
            right: 40%;
            width: 100px;
            height: 100px;
            margin: 20px;
            border: 15px solid #f3f3f3;
            border-radius: 50%;
            border-top: 15px solid #8f8f8f;
            -webkit-animation: spin 2s linear infinite;
            animation: spin 2s linear infinite;
        }
    .regular{
        background-color: white;
        border: none;
        color: #269887;
        }
    .info-container{
        height: 450px;
    }
    .table-views{
        box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
        border-radius: 8px;
        padding: 0;
        margin: 10px 5px;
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
        .buttonColapse, .buttonColapse:hover,.buttonColapse:active{
            background-color: transparent;
            border:none;
            box-shadow:none;
        }

        .textButtonColapse{
            background-color: #1C6776;
            border:none;
            padding: 4px 10px;
            font-size: 11px;
            height: 25px;
            border-radius: 10px;
            margin: 5px 0;
        }
        .restOfButton{
            height: 1px;
            background-color: #1C6776;
        }
        .charge{
            padding: 15px 15px;
            cursor: pointer;
        }
        .charge:hover{
            background-color: #F5F5F5;
        }
        .icon-plus{
            color: #269887;
        }
        .points{
            color: #269887;
            font-weight: 500;
            font-size: 20px;
        }
        .arrow{
            transition: 0.3s;
        } 
        .collapsed .arrow{
            transition: 0.3s;
            transform: rotate(180deg)
        }

    }
    
    @media only screen and (max-width: 600px) {
        .item{
        justify-content: center;
        padding-left: 10px;
        border-left: 4px solid white;
        border-bottom: 1px solid #E9ECEE;
    }
        .item:hover{
            background: #2698870F;
            border-left: 4px solid #1C6776;
        }
    }
    }
.modal-content .modal-vp2{
    .modal-header{
        border: none;
    }
    .input-vp2, button{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;

    }
    .btn-outline-success{
        border-radius: 20px;
        color: #269887;
        border-color: #269887;
    }
    .btn-outline-success:hover, .btn-success{
        color: white;
        background-color: #269887;
        border-color: #269887;
    }
    .btn-success:hover{
        background-color: #27a391;
    }
    .regular{
        background-color: white;
        border: none;
        color: #269887;
    }
    .delete{
        background-color: white;
        border: none;
        color: #DA1414;
    }
    h3{
        font-weight: 500;
        font-size: 20px;
        line-height: 30px;
        text-align: center;
    }
    #loader2 {
            margin: 20px auto;
            z-index: 1;
            width: 100px;
            height: 100px;
            border: 15px solid #f3f3f3;
            border-radius: 50%;
            border-top: 15px solid #8f8f8f;
            -webkit-animation: spin 2s linear infinite;
            animation: spin 2s linear infinite;
        }
    .table-views{
        height: 400px;
        border-radius: 8px;
        padding: 0;
        .t-head{
            background-color: #F5F5F5;
            padding: 5px 15px;
            text-align: left;
        }
        thead tr{
            background-color: #EEF2FA;
            border-radius: 10px;
            font-size: 14px;
        }
        .theading{
            padding: 15px 15px;
        }
        tbody tr {
            border-radius: 10px;
            border-bottom: 1px solid #E9ECEE;
        }
        tbody tr td{
            padding: 15px 15px;
            font-size: 13px;
        }
        .buttonColapse, .buttonColapse:hover,.buttonColapse:active{
            background-color: transparent;
            border:none;
            box-shadow:none;
        }
    }
}

</style>