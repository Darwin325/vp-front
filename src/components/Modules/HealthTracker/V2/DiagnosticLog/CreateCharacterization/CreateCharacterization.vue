<template>
  <div>
    <b-row>
      <b-col cols="12">
        <b-col cols="12" class="header">
          <strong>
            Caracterización
          </strong>
        </b-col>
      </b-col>
    </b-row>

    <b-row>
      <b-col cols="12" sm="6" class="mb-4">
        <diagnostics-selector @change:diagnostics="setDiagnostics"/>
      </b-col>
    </b-row>

    <b-row>
      <b-col cols="12" sm="6" class="mb-5">
        <risks-selector @change:risks="setRisks"/>
      </b-col>
    </b-row>

    <b-row class="mt-5">
      <b-col cols="12">
        <b-card>
          <template #header>
            <strong class="mb-0">Detalle de la investigación</strong>
          </template>
          <b-card-text>
            <b-row>
              <b-col cols="12" sm="6">
                <b-row>
                  <b-col cols="12">
                    <v-select id="select_of_health_tracker"
                              placeholder="¿La enfermedad se encuentra investigada?"
                              label="name"
                              v-model="selected_investigation"
                              :options="optionsInInvestigation">
                      <template slot="no-options">
                        Ningun resultado encontrado...
                      </template>
                    </v-select>
                  </b-col>
                  <b-col cols="12"
                         class="pt-4"
                         v-if="showIsInvestigation">
                    <b-form-group cols="6" class="information-input">
                      <label>Observaciones de la investigación</label>
                      <b-form-textarea
                          class="form-control textarea"
                          placeholder="Escribe aquí tus observaciones"
                          rows="6"
                          max-rows="9"
                      ></b-form-textarea>
                    </b-form-group>
                  </b-col>
                </b-row>
              </b-col>
              <template v-if="showIsInvestigation">
                <b-col cols="12"
                       sm="6"
                       v-if="detailsFile">
                  <b-row class="file-updated">
                    <b-col cols="1">
                      <img
                          id="file-image"
                          src="@/assets/modules/health-tracker/icon/pdf.svg"
                          alt="df">
                    </b-col>
                    <b-col cols="9">
                      <b-row>
                        <b-col>
                          {{ file.name }}
                        </b-col>
                        <b-col cols="12" class="selected-file">
                          Archivo seleccionado
                        </b-col>
                      </b-row>
                    </b-col>
                    <b-col cols="2" class="size-file">
                      {{ file.size }}
                    </b-col>
                  </b-row>
                </b-col>

                <b-col cols="12"
                       sm="6"
                       class="uploader"
                       v-else>
                  <input
                      id="pdf"
                      type="file"
                      accept=".pdf"
                      @change="fileChange"/>
                  <label for="pdf" id="file-drag" class="pointer">
                    <img
                        id="file-image"
                        src="@/assets/images/icons/ht_icon_upload.svg"
                        alt="upload">
                    <div id="start">
                      <div class="text-formatting-v2">
                        <strong>
                          Arrastra aquí el archivo detalle de la investigación
                        </strong>
                      </div>
                      <div class="text-formatting-v2">
                        Documento PDF
                      </div>
                      <br>
                      <span id="photos-btn" class="button-v2 primary text-formatting-v2">
                        <strong>
                          Subir archivo
                        </strong>
                      </span>
                    </div>
                  </label>
                </b-col>
              </template>

            </b-row>
          </b-card-text>
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import controller from './controller'
const { script } = controller()
export default script
</script>

<style
    lang="scss"
    src="./styles.scss" />