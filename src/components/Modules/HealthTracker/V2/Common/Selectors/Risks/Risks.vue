<template>
  <b-row class="mt-4">
    <b-col cols="12">
        <v-select id="risk_id"
                  placeholder="Selecciona el riesgo asociado"
                  label="name"
                  :loading="processing"
                  v-model="parent"
                  :options="getRisksGetter">
          <template slot="no-options">
            Ningun resultado encontrado...
          </template>
        </v-select>
      </b-col>

    <b-col cols="12" class="mt-5">
      <v-select id="risk_id"
                placeholder="Selecciona el riesgo"
                label="name"
                v-model="children"
                :options="getChildren">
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