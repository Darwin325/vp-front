<template>
<div id="updatePoints" class="col-12 p-0">
    <div class="row">
        <b-form-select class="col-md-4 col-sm-12 mt-4" v-model="selectLineDeal" :options="optionsLineDeals" @change="getInfo"></b-form-select>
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

        <div class="col-md-4 col-sm-12">
            <p class="choose">Escoge alguna de estas opciones:</p>
            <div v-for="item in itemsLineDeal" :key="item.id" class="d-flex col-12 p-0">
                <div class="item col-lg-12 col-sm-6" @click="pointsTable(item)">
                    <h3>{{item.type}}</h3>
                    <p v-if="item.name !== ''">{{item.name}}</p>
                </div>
            </div>
        </div>
        <!-- Tabla cargos --> 

         <div v-if="checkCharges" class="table-responsive col-md-7 col-sm-12 table-views">
              <div class="t-head">
                  <p>Lista de Cargos por linea de negocio</p>
              </div>
              <div class="px-3 mb-5">
              <input v-model="datatable.filter" type="text" class="form-control mt-5 input-vp2" placeholder="Buscar Cargo">
              </div>
              <div v-for="category in lineDealInfo.charges" :key="category.id">
                  <b-button v-b-toggle="category.name_category" class="col-12 buttonColapse d-flex align-items-center ">
                      <div class="textButtonColapse col-3 d-flex align-items-center justify-content-between">
                        <p class="m-0 pr-2">{{category.name_category}}</p>
                        <img class="centerImg1" src="@/assets/images/icons/keyboard_arrow.svg" width="15px">
                      </div>
                      <div class="restOfButton col-9"></div>
                </b-button>
                <b-collapse visible :id="category.name_category">
                        <div class="charge d-flex align-items-center justify-content-between" v-for="charge in category.charges" :key="charge.id">{{charge.name}}<span class="icon-plus"></span></div>
                </b-collapse>
              </div>
         </div>

         <!-- Tabla Bolsas de apoyo --> 

         <div v-if="checkSupportBags" class="table-responsive col-md-7 col-sm-12 table-views">
              <div class="t-head">
                  <p>Bolsa de apoyo - {{nameSupportBag}}</p>
              </div>
                    <div class="charge d-flex align-items-center justify-content-between">Puntaje de bolsa de apoyo<span class="icon-plus"></span></div>
         </div>
 </div>
        
        
</div>
</template>

<script>
import { mapActions, mapState } from "vuex";

export default {
    name: "updatePoints",
    data() {
        return {
            selectLineDeal:null,
            optionsLineDeals:[{value:null,text:'Seleccione un Linea de Negocio'}],
            itemsLineDeal:[],
            chargesLineDeal:[],
            nameSupportBag:'',
            checkCharges : false,
            checkScenarios : false,
            checkSupportBags : false,
            datatable: {
                total: 18,
                filter: "",
                perPage: 20,
                columns: [],
                rows: [],
            },
        }
    },
    beforeMount(){
        this.getLineDeals()
    },
    computed: {
    ...mapState("modPlatformSettings", [
        "lineDeals",
        "lineDealInfo",
        "loading"
      ]),
    },
    methods: {
    ...mapActions("modPlatformSettings", [
    'actLineDeals',
    'actGetInfoLineDeal'
    ]),

    getLineDeals(){
        let data = {
                    'page':1,
                    };
        this.actLineDeals(data).then(() => {
            this.lineDeals.data.data.forEach(x => {
                this.optionsLineDeals.push({
                    value:x.id,
                    text:x.name
                })
            });
        })
    },
    getInfo(){
        this.checkCharges = false
        this.checkScenarios = false
        this.checkSupportBags = false
        this.itemsLineDeal = []
        if(this.selectLineDeal !== null){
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
                this.checkCharges = true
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
    },
    pointsTable(x){
        this.checkCharges = false
        this.checkScenarios = false
        this.checkSupportBags = false
        switch (x.type) {
            case 'Cargos':
                this.checkCharges = true
                break;
            case 'Bolsa de Apoyo':
                this.nameSupportBag = x.name
                this.checkSupportBags = true 
                break;
            case 'Platanos':
                console.log('El kilogramo de platanos cuesta $0.48.');
                break;
            case 'Cerezas':
                console.log('El kilogramo de cerezas cuesta $3.00.');
                break;
            case 'Papayas':
                console.log('El kilogramo de mangos y papayas cuesta $2.79.');
                break;
        default:
        }
    },
    },
}

</script>

<style lang="scss">
#updatePoints{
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
    .item:hover{
        background: #2698870F;
        border-left: 4px solid #1C6776;
    }
    .table-views{
        height: fit-content;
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
.modal-content{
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
    #loader {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 150px;
    height: 150px;
    margin: 85px 0 0 -75px;
    border: 16px solid #f3f3f3;
    border-radius: 50%;
    border-top: 16px solid #3498db;
    width: 120px;
    height: 120px;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }

  .loaderSmall {
    display: block;
    z-index: 1;
    width: 30px;
    height: 30px;
    margin: 20px;
    border: 5px solid #f3f3f3;
    border-radius: 50%;
    border-top: 5px solid #8f8f8f;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }
}

</style>