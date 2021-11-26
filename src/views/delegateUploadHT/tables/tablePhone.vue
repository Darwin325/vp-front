<template>
  <div id="tablePhone">
      <h4 class="mt-5 col-12">Progreso de perfiles actualizados</h4>
      <div class="d-flex align-items-center my-3">
      <div class="col-6">
          <b-progress :value="progressBarPhones.employees_with_photo" :max="progressBarPhones.total" class="mt-3"></b-progress>
      </div>
      <p class="col-4 m-0 font-italic .text-black-50">{{progressBarPhones.percentage}}% Cargados</p>
      </div>
      
      <!------------------ Filtro --------------------->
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
                            <template #cell(Editar)="row">
                                <img class="centerImg1 mr-3"  src="@/assets/images/icons/edit-blue.svg" width="20px" @click="editPhone(row.item.Editar)" style="cursor: pointer;">
                            </template>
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


        <!-- 3 MODAL EDITAR  -->

           <b-modal v-if="employeeInfoPhone" id="modal-confirm" hide-footer centered>
                <div class="col-12 d-flex flex-column align-items-center">
                    <div v-if="employeeInfoPhone.phone" class="text-center">
                        <h3 class="pt-5 font-weight-bold">Actualizar teléfono de {{employeeInfoPhone.name}}? </h3>
                        <p>Su teléfono actual es</p><p class="font-weight-bold">{{employeeInfoPhone.phone}}</p>
                    </div>
                    <h3 v-else class="pt-5 font-weight-bold">Ingresar teléfono de {{employeeInfoPhone.name}}? </h3>
                    <input type="number" v-model="newPhone" class="p-2 form-control mt-3 input-vp2 text-center" placeholder="Ingresa el nuevo número">
                    <button class="regular mt-3" @click="$bvModal.hide('modal-confirm')">Cancelar</button>
                    <button class="mt-2 mb-5 col-6 btn btn-success" @click="savePhone()">Guardar Cambios</button>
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
            dataTablePhone:{
                    rows: [],
                },
            runtimePhone:'',
            filterPhone:'',
            filterSelectedPhone:[],
            newPhone:''
        }
    },
    computed: {
        ...mapState("modOhAnalyst", [
        "loading3",
        "tablePhone",
        "employeeInfoPhone",
        "error",
        "message",
        "progressBarPhones"
      ]),
     },
    beforeMount(){    
        let data = {
                page:1
            }
        this.loadRowsPhone(data)
        this.actGetProgressBarPhones()
    },
    methods: {
        ...mapActions("modOhAnalyst", [
        'actCheckEmployeesWithPhone',
        'actGetEmployeePhone',
        'actSaveEmployeePhone',
        'actGetProgressBarPhones'
        ]),
        startTipyngPhone(){
            clearTimeout(this.runTime)
        },
        editPhone(x){
            this.actGetEmployeePhone(x).then(() => {
                this.$root.$emit('bv::show::modal','modal-confirm')
            })
        },
        savePhone(){
            let data = {
                phone:this.newPhone,
                id:this.employeeInfoPhone.id
            }
            this.actSaveEmployeePhone(data).then(() => {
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
                            Telefonó:(x.phone?x.phone: '---'),
                            Editar:x.id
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