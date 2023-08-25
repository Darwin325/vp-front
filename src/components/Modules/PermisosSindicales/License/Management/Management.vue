<template>
  <b-col cols="12">
    <b-overlay :show="processingTraceabilityGetter" rounded="sm">
      <b-table responsive small :items="traceabilityGetter.data" :fields="fields" caption-top stacked="sm">
        <template #table-caption>
          <span class="pl-4 table-caption">Gestión del permiso</span>
        </template>

        <template #cell(management)="row">
          <img :src="require(`@/assets/modules/permisos-sindicales/icons/${row.item.status}.svg`)"
               :alt="row.item.status">
          {{ formatStateManagement(row.item) }}
        </template>

        <template #cell(updated_at)="{ item: { updated_at } }">
          {{ formatUpdateAt(updated_at) }}
        </template>
      </b-table>
      <vue-pagination class="pagination-center"
                      :data="traceabilityGetter"
                      :limit="10"
                      @pagination-change-page="changePage" />
    </b-overlay>
  </b-col>
</template>

<script>
import controller from './controller'
const { script } = controller()
export default script
</script>

<style
    lang="scss"
    src="./styles.scss" />