<script>
import controller from './controller'
const { script } = controller()
export default script
</script>

<template>
  <div class="main-filters">
    <div class="title-primary">
      Filtros
    </div>
    <div class="row">
      <div class="col-md-3">
        <div class="title-filters">
          Aprobaciones con tiquetes
        </div>
        <div class="baseline_box mb-2">
          <b-form-select class="ml-1 mt-2 mb-1 SelectCategoria"
                         v-model="selectTicketType"
                         :options="optionsTicketType"
                         @change="emitEvent"/>
        </div>
      </div>
      <div class="col-md-3">
        <div class="title-filters">
          Gestión de tiquetes
        </div>
        <div class="baseline_box mb-2">
          <b-form-select class="ml-1 mt-2 mb-1 SelectCategoria"
                         v-model="selectManagement"
                         :options="optionsManagement"
                         @change="emitEvent"/>
        </div>
      </div>
      <div class="col-md-3">
        <div class="title-filters">
          Aprobación
        </div>
        <div class="baseline_box mb-2">
          <b-form-select class="ml-1 mt-2 mb-1 SelectCategoria"
                         v-model="selectTypeManagement"
                         :options="optionsTypeManagement"
                         @change="emitEvent"/>
        </div>
      </div>
      <div class="col clear-filters">
        <button class="button-danger"
                @click.prevent="clearFilters">
          Quitar todos los filtros
        </button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="./styles.scss" />