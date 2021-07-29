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
    </div>
        <div class="row" v-if="selected === 'lineas-negocios'">
                <LineBusiness/>
        </div>

        <div class="row" v-if="selected === 'bolsas-apoyo'">
                <SupportBag/>
        </div>
</div>
</template>

<script>
import { mapState } from "vuex";
import LineBusiness from './updateInfo/lineBusiness.vue'
import SupportBag from './updateInfo/supportBag.vue'
export default {
    name: "UpdateInfo",
    components: {
        LineBusiness,
        SupportBag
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
        .theading{
            padding: 15px 15px;
            background-color: #EEF2FA;
            border-radius: 10px;
            text-align: left;
        }
        tbody tr td{
            padding: 15px 15px;
            border-radius: 10px;
            cursor: pointer;
        }
        tbody tr td:hover{
            background-color: #F5F5F5;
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
}

</style>