<template>
  <b-modal
      :ref="modal_name"
      hide-footer
      centered
      hide-header-close
      class="p-2 d-block"
      title="Reporte Consolidado Permisos Sindicales">
    <div class="col-12 d-flex my-5">
      <div class="col-6 text-center">
        <label>Desde:</label>
        <b-form-datepicker
            v-model="start_date"
            :max="max_date"
            class="mb-2" />
      </div>
      <div class="col-6 text-center">
        <label>Hasta:</label>
        <b-form-datepicker
            :disabled="!Boolean(start_date !== '')"
            v-model="end_date"
            :min="start_date"
            :max="max_date"
            class="mb-2" />
      </div>
    </div>
    <div class="text-center my-5">
      <a
          v-if="start_date !== '' & end_date !== ''"
          class="btn btn-success p-3"
          :href="`${serverPath}/LicensesByBpExport?start_date=${start_date}&end_date=${end_date}`"
          target="blanck"
          download>
        Consolidar Reporte
      </a>
    </div>
    <b-button
        class="mt-3"
        variant="outline-danger"
        block
        @click="close">
      Cerrar
    </b-button>
  </b-modal>
</template>

<script>
import serverConfig from "@/services/config"

export default {
  name: "Modal",
  data: () => ({
    serverPath: serverConfig.permisosURL,
    start_date: "",
    end_date: ""
  }),
  computed: {
    /**
     * Nombre de la modal
     **/
    modal_name () {
      return "modal-all-demands"
    },
    /**
     * Fecha maxima para el calendario
     **/
    max_date () {
      return this.get_year+'-'+(this.get_mont + 3)+'-'+this.get_day
    }
  },
  methods : {
    /**
     * Abirir la modal
     **/
    show() {
      this.showModal(this.modal_name)
    },
    /**
     * Cerrar la modal y limpiar los campos
     **/
    close () {
      this.hideModal(this.modal_name)
      this.start_date = ""
      this.end_date = ""
    }
  }
}
</script>

<style scoped>

</style>