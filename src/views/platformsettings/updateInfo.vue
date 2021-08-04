<template>
<div id="updateInfo" class="col-12 p-0">
    <div class="row">
        <div class="col-lg-4 col-sm-12 mt-4">
            <b-form-select v-model="selected" :options="options"></b-form-select>
        </div>
        <!-- Boton Crear Linea de Negocio -->
        <div v-if="selected === 'lineas-negocios'" class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create" @click="$bvModal.show('modal-create-lb')">Agregar Línea de Negocio <span>+</span></button>
        </div>
        <!-- Boton Crear Bolsa de Apoyo -->
        <div v-if="selected === 'bolsas-apoyo'" class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create" @click="$bvModal.show('modal-create-sb')">Agregar Bolsa de Apoyo <span>+</span></button>
        </div>
        <!-- Boton Crear Escenario -->
        <div v-if="selected === 'escenarios'" class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create" @click="$bvModal.show('modal-create-sc')">Agregar Escenario <span>+</span></button>
        </div>
        <!-- Boton Grupo de Cargos -->
        <div v-if="selected === 'grupo-cargos'" class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create" @click="$bvModal.show('modal-create-gc')">Agregar Grupo de Cargos <span>+</span></button>
        </div>
        <!-- Boton Crear Cargo -->
        <div v-if="selected === 'cargos'" class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create" @click="$bvModal.show('modal-create-ch')">Agregar Cargo <span>+</span></button>
        </div>
        <!-- Boton Punto de Venta -->
        <div v-if="selected === 'punto-ventas'" class="col-lg-4 col-sm-12 mt-4">
            <button class="btn-create" @click="$bvModal.show('modal-create-ps')">Agregar Punto de Venta <span>+</span></button>
        </div>
    </div>
        <div v-if="selected == null" class="mt-5 px-4 row col-12">
        <p class="alert alert-warning col-12" role="alert">Aún no has elegido una categoría</p>
        <div class="row col-12 d-flex justify-content-center">
            <img src="@/assets/images/platformSettings/undraw_Dropdown_menu_re_jqqs 1.svg" alt="" class="col-5 mt-5">
        </div>
        </div>
        <div class="row" v-if="selected === 'lineas-negocios'">
                <LineBusiness/>
        </div>

        <div class="row" v-if="selected === 'bolsas-apoyo'">
                <SupportBag/>
        </div>

        <div class="row" v-if="selected === 'escenarios'">
                <Scenarios/>
        </div>

        <div class="row" v-if="selected === 'cargos'">
                <Charges/>
        </div>

        <div class="row" v-if="selected === 'punto-ventas'">
                <PointSales/>
        </div>

        <div class="row" v-if="selected === 'grupo-cargos'">
                <GroupOfCharges/>
        </div>
</div>
</template>

<script>
import { mapState } from "vuex";
import LineBusiness from './updateInfo/lineBusiness.vue'
import SupportBag from './updateInfo/supportBag.vue'
import Scenarios from './updateInfo/scenarios.vue'
import Charges from './updateInfo/charges.vue'
import PointSales from './updateInfo/pointsSales.vue'
import GroupOfCharges from './updateInfo/groupOfCharges.vue'

export default {
    name: "UpdateInfo",
    components: {
        LineBusiness,
        SupportBag,
        Scenarios,
        Charges,
        PointSales,
        GroupOfCharges
    },
    data() {
        return {
            selected:null,
            options:[
                {value: null, text:'Eliga una categoria'},
                {value: 'lineas-negocios', text:'Lineas de Negocios'},
                {value: 'escenarios', text:'Escenarios'},
                {value: 'bolsas-apoyo', text:'Bolsas de Apoyo'},
                {value: 'punto-ventas', text:'Punto de ventas'},
                {value: 'grupo-cargos', text:'Grupo de Cargos'},
                {value: 'cargos', text:'Cargos'},
                {value: 'empleados', text:'Empleados'},

            ],
        }
    },
    computed: {
    ...mapState("modPlatformSettings", [
      "loading"
      ]),
  },
}

</script>

<style lang="scss">
#updateInfo{
    .custom-select{
        padding: 10px 10px;
        font-size: 15px;
        height: 50px;
        border-radius: 10px;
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
}

</style>