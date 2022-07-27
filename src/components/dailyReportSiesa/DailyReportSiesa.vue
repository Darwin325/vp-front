<template>
  <div class="card">
    <div class="card-header">
      <b>Reportes por día SIESA</b>
    </div>
    <div class="card-body pl-4">
      <div class="row mt-3">
        <!-- Calendar -->
        <div class="col-12 mb-4">
          <b-form-datepicker
              :disabled="processing"
              locale="es"
              v-model="date"
              size="lg"
              class="mb-2"
              :max="date_end"
              @input="change_date()"/>
        </div>

        <!-- List Files -->
        <b-row class="col-12">
          <b-col
              class="row col-12"
              v-for="(file, key_files) in getFiles"
              :key="key_files">
            <div class="col-md-8 mt-2">
              <div class="title-row">{{ file.name }}</div><br>
              <div class="subtitle-row text-success text-uppercase">
                <span class="icon icon-checkmark mr-1" />
                Cargado <span class="text-dark"> | {{ $moment(file.created_at).format("LL") }} </span>
              </div>
            </div>
            <div class="col-md-4 text-right mt-2">
              <b-button
                  pill
                  class="text-center"
                  variant="outline-primary"
                  @click="download(file.id, file.name, key_files)">
                <!-- Download file -->
                <div v-if="processing && click_current === key_files">
                  Descargando
                  <b-spinner small />
                </div>
                <div v-else>
                  Descargar
                  <span class="icon icon-download" />
                </div>
              </b-button>
            </div>
          </b-col>
        </b-row>

        <!-- List Files -->
        <b-row class="col-12">
          <b-col
              class="row col-12"
              v-for="(file, key_files) in getFiles"
              :key="key_files">
            <div class="col-md-8 mt-2">
              <div class="title-row">{{ file.name }}</div><br>
              <div class="subtitle-row text-success text-uppercase">
                <span class="icon icon-checkmark mr-1" />
                Cargado <span class="text-dark"> | {{ $moment(file.created_at).format("LL") }} </span>
              </div>
            </div>
            <div class="col-md-4 text-right mt-2">
              <b-button
                  pill
                  class="text-center"
                  variant="outline-primary"
                  @click="download(file.id, file.name, key_files)">
                <!-- Download file -->
                <div v-if="processing && click_current === key_files">
                  Descargando
                  <b-spinner small />
                </div>
                <div v-else>
                  Descargar
                  <span class="icon icon-download" />
                </div>
              </b-button>
            </div>
          </b-col>
        </b-row>
        <!-- end -->
      </div>
    </div>
    <!-- Form -->
    <!-- <b-form
        enctype="multipart/form-data"
        @submit.prevent="upload">
      <button
          ref="submit"
          style="display:none;"
          :disabled="processing"
      />
      <b-form-file
          v-model="file"
          :class="getErrors.file ? 'is-invalid' : null"
          show-size
          placeholder="Elija un archivo o suéltelo aquí..."
          drop-placeholder="Suelta el archivo aquí..." />
      <b-form-invalid-feedback>
        {{ getErrors.file }}
      </b-form-invalid-feedback>
    </b-form>

    < modal -->
    <div>
      <b-modal
          :ref="modal_name"
          hide-footer
          centered
          title="Atención al mensaje:"
          no-close-on-backdrop
          @hidden="hideModal(modal_name)">
        <div class="d-block text-center">
          <h3 v-text="message_of_modal" />
        </div>
        <b-button
            class="mt-3"
            variant="outline-danger"
            block
            @click="hideModal(modal_name)">
          Cerrar
        </b-button>
      </b-modal>
    </div>
    <!-- end -->
  </div>
</template>

<script>
import {
  mapActions,
  mapGetters
} from "vuex";

export default {
  name: "DailyReportSiesa",
  data: () => ({
    file: null,
    selected: false,
    date: null,
    date_end: null,
    processing: false,
    click_current: -1,
    message_of_modal: ""
  }),
  computed: {
    ...mapGetters("modSiesaTips",[
      "getFiles",
      "getErrors"
    ]),
    modal_name () {
      return "modal-daily-report-siesa"
    }
  },
  beforeMount() {
    this.date_end = this.get_today
    // this.getGetFiles()
  },
  watch: {
    getFiles() {
      if (!this.getFiles.length) {
        // Message of exist date (different of null)
        const message = this.date ? `para la fecha: ${this.date}` : 'para: Reportes por día SIESA'
        this.message_of_modal = `¡Lo sentimos!, no se encontraron datos ${message}`
        return this.showModal(this.modal_name)
      }
    }
  },
  methods: {
    ...mapActions("modSiesaTips", [
      "uploadFile",
      "downloadFile",
      "getGetFiles"
    ]),
    getReport(){
      // window.open('https://api-dev.virtualpartner.com.co/outsourcedexport/2021-12-01','_blank');
      // await this.uploadFile({})
    },
    async change_date () {
      // query of search create_at
      const query = { created_at: this.date }
      this.processing = true
      await this.getGetFiles(query)
      this.processing = false
    },
    async upload() {
      const self = this
      const form = new FormData();
      form.append('file', self.file)
      this.processing = true
      this.click_current = -1
      await self.uploadFile(form)
      this.processing = false
    },
    async download(file_id = "", name = "", key_file_click = -1) {
      this.processing = true
      this.click_current = key_file_click
      await this.downloadFile({ file_id, name })
      this.processing = false
    }
  },
};
</script>

<style lang="scss" scoped>
.title-row{
  /* Body Semibold */
  font-family: Open Sans;
  font-style: normal;
  font-weight: 600;
  font-size: 14px;
  line-height: 19px;
  color: #454545;
}

.subtitle-row{
  font-family: Poppins;
  font-style: normal;
  font-weight: normal;
  font-size: 10px;
  line-height: 15px;
  color: #454545;
  opacity: 0.6;

  margin-top: -20px;
}
</style>