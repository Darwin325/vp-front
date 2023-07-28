<template>
  <b-row class="mt-4">
    <b-col cols="12">
        <v-select id="diagnostic_id"
                  placeholder="Busca un grupo de diagnóstico"
                  label="code_name"
                  :options="getGroupsDiagnostics"
                  :loading="processing_parents"
                  v-model="parent"
                  @search="searchParent">
          <template slot="no-options">
            Ningun resultado encontrado...
          </template>
        </v-select>
      </b-col>

    <b-col cols="12" class="mt-5">
      <v-select id="diagnostic_id"
                placeholder="Busca un diagnóstico"
                label="code_name"
                :options="getDiagnostics"
                :disabled="processing_children"
                :loading="processing_children"
                v-model="children"
                @search="searchChildren">
        <template slot="no-options">
          Ningun resultado encontrado...
        </template>
      </v-select>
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