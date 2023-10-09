<template>
  <b-col cols="12">
    <b-overlay :show="processingTraceabilityGetter" rounded="sm">
      <b-table responsive
               small
               :items="traceabilityGetter.data"
               :fields="fields"
               hover
               selectable
               @row-selected="onRowSelected"
               caption-top
               ref="tableManagement"
               stacked="sm">

        <template v-if="beginRetraction"
                  #cell(selected)="{ rowSelected }" >
          <img :src="require(`@/assets/modules/permisos-sindicales/icons/tables/${rowSelected ? 'checkbox-selected': 'checkbox'}.svg`)"
               :alt="rowSelected ? 'checkbox-selected': 'checkbox'">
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