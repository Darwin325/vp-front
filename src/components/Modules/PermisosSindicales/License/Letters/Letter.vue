<template>
  <b-col cols="12" sm="6">
    <b-overlay :show="false" rounded="sm">
      <b-tabs>
        <!-- permiso -->
        <b-tab title="Permiso">
          <license :id="id"/>
        </b-tab>

        <!-- respuesta -->
        <b-tab title="Respuesta" active>
<!--          <approval :id="id"/>-->
          <div v-html="htmlObject(downloadApproval)" />
        </b-tab>

        <!-- options -->
        <template #tabs-end>
          <li class="nav-item align-self-center">Descargar PDF's:</li>
          <li class="nav-item align-self-center pl-3">
            <a :href="downloadLicense"
               target="_blank">
              Permiso
            </a>
          </li>
          <li class="nav-item align-self-center pl-1">
            <a :href="downloadApproval"
               target="_blank">
              - Respuesta
            </a>
          </li>
        </template>
      </b-tabs>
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