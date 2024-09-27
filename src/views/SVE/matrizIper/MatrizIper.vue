<template>
  <div>
    <hr class="hr-filter-info" />
    <FilterMatrizIper />
    <hr class="hr-filter-info" />
    <AlertComponent v-if="!isSearch" :text="'Selecciona un Área para poder identificar peligros y evaluar riesgos. Tambien puedes usar el filtro para consultar estados de las áreas y vigencias de matriz.'" />
    <Area :title="title" />
  </div>
</template>

<script>
import AlertComponent from './components/AlertComponent.vue';
import FilterMatrizIper from './components/FilterMatrizIper.vue';
import Area from './components/Area.vue';
  export default {
    name: "MatrizIper",
    components: {
      FilterMatrizIper,
      AlertComponent,
      Area
    },
    data() {
      return {
        isSearch: false,
        title: 'N. Área / Cargo'
      }
    },
  }
</script>

<style lang="scss" scoped>

</style>