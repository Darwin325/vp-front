<template>
  <div class="col-lg-4 col-sm-12 mt-4">
            <b-form-select v-model="selected2" :options="options" @change="change"></b-form-select>
</div>
</template>

<script>
import { mapActions } from "vuex";
export default {
    name: "SelectSettings",
    data() {
        return {
            selected2:null,
            options:[
                {value: null, text:'Eliga una categoria'},
                {value: 'bancos', text:'Bancos'},
                {value: 'lineas-negocios', text:'Lineas de Negocios'},
                {value: 'zonas', text:'Zonas'},
                {value: 'escenarios', text:'Escenarios'},
                {value: 'bolsas-apoyo', text:'Bolsas de Apoyo'},
                {value: 'punto-ventas', text:'Punto de ventas'},
                {value: 'grupo-cargos', text:'Grupo de Cargos'},
                {value: 'cargos', text:'Cargos'},
                {value: 'empleados', text:'Empleados'},
    ],  
        }
    },
    methods: {
    ...mapActions("modPlatformSettings", ["actSelected"]),

    change() {
        this.actSelected(this.selected2)
    }
    }
}
</script>

<style>

</style>