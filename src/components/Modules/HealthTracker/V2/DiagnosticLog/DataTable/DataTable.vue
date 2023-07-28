<template>
  <b-row id="table-diagnostic-log">
    <b-col cols="12">
      <b-table class="table-views"
               :items="columns"
               :fields="fields"
               responsive
               small
               no-border-collapse
               :busy="processing"
               hover>
        <template #cell(options)="row">
          <span class="p-1 pointer"
                @click.prevent="edit(row.item)">
            <img alt="edit"
                 :src="require('@/assets/modules/health-tracker/icon/edit.svg')" />
          </span>
          <span class="p-1 pointer"
                @click.prevent="forget(row.item)">
            <img alt="delete"
                :src="require('@/assets/modules/health-tracker/icon/delete.svg')" />
          </span>
        </template>

        <template #table-busy>
          <loader-version2  class="mb-3"/>
        </template>
      </b-table>

    </b-col>
    <b-col cols="12" class="d-flex justify-content-center">
<!--      <pagination-->
<!--          :data="fields"-->
<!--          @pagination-change-page="changePage" />-->
    </b-col>
  </b-row>
</template>

<script>
import controller from './controller'
const { script } = controller()
export default script
</script>

<style
    lang="scss"
    src="./styles.scss" />