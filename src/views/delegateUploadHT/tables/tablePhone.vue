<template>
  <div id="tablePhone">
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
                            <input v-model="filterPhone" @keydown="startTipyngPhone()" @keyup="finishTipyngPhone()" type="text" class="form-control my-3 input-vp2" placeholder="Busqueda por Nombre o punto de venta">
                        </div>
                        <div class="col-xl-5 col-sm-10">
                            <h3>Estado de novedad:</h3>
                            <div class="d-flex flex-wrap">
                                <div class="m-3 d-flex align-items-center">
                                    <input v-model="filterSelectedPhone" type="radio" v-on:change="filterStatusPhone()" id="approved" name="approved" value="approved">
                                    <label for="approved"> 
                                        <span class="status mt-4 p-3" style="background-color:#EDF9F0">
                                            <img class="centerImg1 mr-3"  src="@/assets/images/icons/check.svg" width="20px">Cargado
                                        </span>    
                                    </label>
                                </div>
                                <div class="m-3 d-flex align-items-center">
                                    <input v-model="filterSelectedPhone" type="radio" v-on:change="filterStatusPhone()" id="pending" name="pending" value="pending">
                                    <label for="pending"> 
                                        <span class="status mt-4 p-3" style="background-color:#FFF4EC">
                                            <img class="centerImg1 mr-3"  src="@/assets/images/icons/orange-clock.svg" width="20px">Pendiente
                                        </span>   
                                    </label>
                                </div>
                                <div class="m-3 d-flex align-items-center">
                                    <input v-model="filterSelectedPhone" type="radio" v-on:change="filterStatusPhone()" id="all" name="all" value=""> <p class="m-0">Todos</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </b-collapse>

    <!------------------------ table --------------------------------------->


      <div class="mt-5" v-if="loading3" id="loader"></div>
      <div v-else>
                        <div class="mt-3 table-responsive tableAbs  check-status">
                            <b-table
                            :items="dataTablePhone.rows"
                            class="col-12 mt-2"
                            >
                                <template #cell(Nombre)="row">
                                    {{row.item.Nombre.name}}<br>
                                    <b>c.c. {{row.item.Nombre.cc}}</b>
                                </template>
                            </b-table>
                            <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
                                <Pagination :data="tablePhone" :limit="10" @pagination-change-page="loadRowsPhonePag"></Pagination>
                            </div>
                        </div>
        </div>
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
            dataTablePhone:{
                    rows: [],
                },
            runtimePhone:'',
            filterPhone:'',
            filterSelectedPhone:[],
        }
    },
    computed: {
        ...mapState("modOhAnalyst", [
        "loading3",
        "tablePhone"
      ]),
     },
    beforeMount(){    
        let data = {
                page:1
            }
        this.loadRowsPhone(data)
    },
    methods: {
        ...mapActions("modOhAnalyst", [
        'actCheckEmployeesWithPhone',
        ]),
    startTipyngPhone(){
            clearTimeout(this.runTime)
        },
        finishTipyngPhone(){
            let data = {
                search: this.filterPhone,
                status: this.filterSelectedPhone
            } 
            this.runTimePhone = setTimeout(() => {
                      this.loadRowsPhone(data)
            }, 1500);   
        },
        filterStatusPhone(){
            let data = {
                search: this.filterPhone,
                status: this.filterSelectedPhone
            } 
            this.loadRowsPhone(data)
        },
    loadRowsPhone(data){
            this.actCheckEmployeesWithPhone(data).then(() =>{
                this.dataTablePhone.rows = []
                
                this.tablePhone.data.forEach(x => {
                    let employee = {
                        name:x.name,
                        cc: x.cc
                        }
                    this.dataTablePhone.rows.push({
                            Nombre:employee,
                            Cargo:x.charge,
                            Area:x.area,
                            Telefonó:(x.phone?x.phone: '---')
                    })
                })
            })
        },
        loadRowsPhonePag(page = 1){
            let data = {
                search: this.filter,
                page:page,
                status: this.filterSelected
            }
            this.loadRowsPhone(data)
        },
    }
}
</script>

<style lang="scss">
#tablePhone {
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
  .p2 {
    font-family: "Open Sans";
    font-style: normal;
    font-weight: normal;
    font-size: 14px;
    line-height: 16px;
    color: #1C3A4E;
    padding-left: 5%;
    text-align: justify;
  }

  #loader {
    position: absolute;
    left: 50%;
    top: 50%;
    z-index: 1;
    width: 150px;
    height: 150px;
    margin: 150px 0 0 -75px;
    border: 16px solid #f3f3f3;
    border-radius: 50%;
    border-top: 16px solid #3498db;
    width: 120px;
    height: 120px;
    -webkit-animation: spin 2s linear infinite;
    animation: spin 2s linear infinite;
  }

  @-webkit-keyframes spin {
    0% { -webkit-transform: rotate(0deg); }
    100% { -webkit-transform: rotate(360deg); }
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  /* Add animation to "page content" */
  .animate-bottom {
    position: relative;
    -webkit-animation-name: animatebottom;
    -webkit-animation-duration: 1s;
    animation-name: animatebottom;
    animation-duration: 1s
  }

  @-webkit-keyframes animatebottom {
    from { bottom:-100px; opacity:0 }
    to { bottom:0px; opacity:1 }
  }

  @keyframes animatebottom {
    from{ bottom:-100px; opacity:0 }
    to{ bottom:0; opacity:1 }
  }

  #myDiv {
    display: none;
    text-align: center;
  }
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
    .check-status{
        .status{
        padding: 5px 10px;
        border-radius: 20px;
        font-size: 14px;
        }
    }
    .file-upload-img {
        height: 200px;
        border-radius: 15px;
        text-align: center;
        display: flex;
        align-items: center;
        border: 2px #0C9E42 dashed;
        margin-bottom: 15px;
        box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);

            input[type="file"] {
            opacity: 0;
            filter: alpha(opacity=0);
            display: block;
            position: absolute;
            cursor: pointer;
            z-index: 1;
            height: 150px;
            }

            span p{
                height: 150px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
    }
}
</style>