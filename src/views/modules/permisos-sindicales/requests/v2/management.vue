<script>
import { airlineService } from '@/services/modules/common/airlines/service'
import { getLicenseManagementService } from '@/services/modules/permisos-sindicales/v2/licenses/gestor-impuestos/service'
export default {
  name: 'management'
  , components: {
    layoutComponent: () => import('@/layouts/modules/permisos-sindicales/v2/app.vue')
    , letterComponent: () => import('@/components/Modules/PermisosSindicales/License/Management/Letter/Letter.vue')
  }
  , data:() => ({
    airlines: []
    , letter: {}
    , processing: true
  })
  , computed: {
    licenseId () {
      return Number(this.$route.params.id || 0)
    }
    , managementId () {
      return Number(this.$route.params.management || 0)
    }
    , businessPartnerLetter () {
      return this.letter.business_partner || Object.assign({
        name: null
        , email: null
        , society: null
        , signature: null
        , position: null
      })
    }
  }
  , mounted () {
    Promise.all([ airlineService(), getLicenseManagementService(this.licenseId, this.managementId) ])
        .then((responses) => {
          const [one, two] = responses
          const { result: { data: airlines }} = one
          const { result: letter } = two
          this.airlines = airlines
          this.letter = letter
        })
        .catch(console.error)
        .finally(() => this.processing = false)
  }
}

</script>

<template>
  <layout-component headerTitle="SOLICITUDES - GESTIÓN DE TIQUETES"
                    :showLocation="false">
    <template #container>
      <b-card>
        <b-card-text>
         <b-row align-h="between">
           <b-col cols="12" sm="6">
             <b-row>
               <b-col cols="12" class="title">Datos de compra de tiquetes</b-col>
               <b-col cols="12" class="mt-3">
                 <b-tabs
                     active-nav-item-class="font-weight-bold"
                     content-class="mt-3 p-2 avoid-overflow">
                   <b-tab title="Compra de tiquetes" active>
                    <p class="tab-title">
                      Aerolínea
                    </p>
                     <b-form-select class="ml-1 mt-2 mb-1"
                                    size="lg"
                                    value-field="id"
                                    text-field="name"
                                    :options="airlines">
                       <template #first>
                         <b-form-select-option :value="null"
                                               disabled>
                           Selecciona aerolinea
                         </b-form-select-option>
                       </template>
                     </b-form-select>
                     <p class="tab-title">
                       Precio de tiquetes
                     </p>
                     <b-form-input size="lg" placeholder="Escribe el valor de los tiquetes" />

                     <p class="tab-title">
                       Bussines partner registrado
                     </p>
                     <p> {{ businessPartnerLetter.name }} </p>
                     <p> Correo registrado: {{ businessPartnerLetter.email }} </p>

                     <p class="tab-title">
                       Soporte de tiquetes
                     </p>


                     <form id="file-upload-form"
                           class="uploader-permisos-sindicales">
                       <input id="files"
                              type="file"
                              accept=".pdf" />

                       <label for="files"
                              id="file-drag"
                              class="pointer">
                         <img id="file"
                              src="@/assets/modules/permisos-sindicales/icons/uploader/vector.svg"
                              alt="vector">
                         <div id="start">
                           <div class="text-formatting-v2">
                             <strong>
                               Arrastra aquí el archivo tiquetes de viaje
                             </strong>
                           </div>
                           <div class="text-formatting-v2">
                             Documento PDF
                           </div>
                           <br>
                           <span id="phones-btn"
                                 class="button-v2 primary-permisos-sindicales text-formatting-v2">
                          <strong>
                            Subir archivo
                          </strong>
                        </span>
                         </div>
                       </label>
                     </form>

                     <p class="tab-title">
                       Comentario adicional
                     </p>
                     <b-form-textarea id="textarea"
                                      placeholder="Escribe si tienes algún comentario adicional de la gestión de tiquetes para el Bussines partner"
                                      rows="5"
                                      max-rows="6"
                     ></b-form-textarea>

                     <button class="button-v2 primary-permisos-sindicales disable text-formatting-v2 mt-4">
                       Enviar tiquetes <img src="@/assets/modules/permisos-sindicales/icons/btns/send.svg"
                                            alt="send">
                     </button>
                   </b-tab>
                 </b-tabs>
               </b-col>
             </b-row>
           </b-col>
           <b-col cols="12" sm="5" class="mt-5 mt-sm-0">
             <letter-component :letter="letter" :processing="processing"/>
           </b-col>
         </b-row>
        </b-card-text>
      </b-card>
    </template>
  </layout-component>
</template>

<style lang="scss">
.card {
  word-wrap: normal;
}
// ## TITULO DE LA PAGINA
.title {
  padding: 8px 0 8px 8px;
  border-radius: 4px;
  gap: 40px;
  background-color:  rgba(236, 239, 241, 1);
  font-family: 'Ubuntu', sans-serif;
  font-size: 16px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: 0;
  text-align: left;
  color: rgba(38, 50, 56, 1);
}
// ## TAB'S
.nav-link.active {
    color: rgba(14, 51, 58, 1) !important;
    border-bottom: 3px solid rgba(14, 51, 58, 1)!important;
    font-family: 'Ubuntu', sans-serif;
    font-size: 12px;
    font-weight: 700;
    line-height: 16px;
    letter-spacing: 0;
    text-align: left;
}
.tab-title {
  font-family: 'Ubuntu', sans-serif;
  font-size: 16px;
  font-weight: 700;
  line-height: 28px;
  letter-spacing: 0;
  text-align: left;
  color: rgba(28, 103, 118, 1);
  padding-top: 10px;
}
// BTNS DISABLES
</style>