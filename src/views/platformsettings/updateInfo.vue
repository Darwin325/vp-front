<template>
<div id="updateInfo" class="col-12 p-0">
    <div class="col-xl-4 col-sm-12 mt-4">
        <b-form-select v-model="selected" :options="options" @select="chargeTables"></b-form-select>
    </div>
</div>
</template>

<script>
export default {
    name: "UpdateInfo",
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

            ]
        }
    },
    methods: {
        chargeTables(){
            console.log('prueba')
        }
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
}
</style>