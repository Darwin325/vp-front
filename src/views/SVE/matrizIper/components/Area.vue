<template>
  <div class="mt-5">
    <h1 class="title-area">
      <img src="@/assets/images/icons/record-circle-line.png" alt="">
      {{ title }}
    </h1>
    <div class="mt-5 d-flex">
      <button class="btn-detail-area mr-5">
        Detalle del área
        <img src="@/assets/images/icons/eye-line.svg" alt="">
      </button>
      <button class="btn-detail-area">
        Historial de modificaciones del Área
        <img src="@/assets/images/icons/refresh-oclok.png" alt="">
      </button>
    </div>
    <hr class="hr-filter-info" />
    <div class="mt-5 card-activity">
      <div class="row">
        <div class="col-md-2">
          <ListCategories />
        </div>
        <div class="col-md-10">
          <ActivityAndCategory />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ListCategories from './ListCategories.vue';
import ActivityAndCategory from './ActivityAndCategory.vue';
  export default {
    props: {
      title: {
        type: String,
        default: "",
      }
    },
    components: {
      ListCategories,
      ActivityAndCategory
    }
  }
</script>

<style lang="css" scoped>
.title-area {
  color: "#263238" !important;
  font-size: 21px !important;
  line-height: 24px !important;
}
.btn-detail-area {
  border: 1px solid #5D5FEF;
  border-radius: 4px;
  padding: 6px 12px 6px 12px;
  color: #5D5FEF;
  font-size: 16px;
  background-color: white;
}
.card-activity {
  border: 1px solid #CFD8DC;
  padding: 24px;
  border-radius: 8px;
}
</style>