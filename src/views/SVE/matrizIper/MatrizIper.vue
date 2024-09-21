<template>
  <div>
    <hr class="hr-filter-info" />
    <FilterMatrizIper />
    <hr class="hr-filter-info" />
    <AlertComponent v-if="!isSearch" />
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
        title: 'N. Área'
      }
    },
  }
</script>

<style lang="scss" scoped>

</style>