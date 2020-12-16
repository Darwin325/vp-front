<template>
  <div id="page-onboarding" class="processes d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <div class="row">
        <div class="col-md-6 pt-4">
          <h2 class="mb-4">PROCESO DISCIPLINARIO - RD001</h2>
          <div class="row process-info-2 mx-1 mb-5">
            <p>
              Información del colaborador
            </p>
            <div class="col-md-5 p-2">
              <span class="icon icon-table mx-1"></span>
              Diego Camilo Franco 
            </div>
            <div class="col-md-7 p-2">
              <span class="icon icon-table mx-1"></span>
              Fecha de la presunta falta: 12 de NOV, 2020
            </div>
            <div class="col-md-2 p-2">
              <span class="icon icon-table mx-1"></span>
              3854839
            </div>
            <div class="col-md-4 p-2">
              <span class="icon icon-table mx-1"></span>
              Cervecería Tocancipá
            </div>
            <div class="col-md-4 p-2">
              <span class="icon icon-table mx-1"></span>
              Sociedad: Bavaria S.A
            </div>
            <div class="col-md-2 p-2">
              <span class="icon icon-table mx-1"></span>
              UTIBAC
            </div>
          </div>
          <div class="title-status">
            <span class="font-weight-bold">Selecciona cada etapa</span> para ver su documentación
            <div style="position: relative;">
              <StepProgress :step="process.status"></StepProgress>
            </div>
          </div>
          <br/>
          <br/>
          <br/>
          <br/>
          <br/>
          <br/>
          <template >
            <div class="accordion mx-auto" role="tablist">
              <b-card no-body class="mb-4" v-if="process.status == 1">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-1>
                    <span class="mx-4"></span>
                    Datos generales de la citación
                  </b-button>
                </b-card-header>
                <b-collapse
                  id="accordion-1"
                  accordion="my-accordion"
                  role="tabpanel"
                >
                  <b-card-body>
                    <b-card-text>
                      <table class="formTable w-100 mx-auto text-right">
                        <tr class="">
                          <td>
                            Fecha de la citación
                          </td>
                          <td width="20"></td>
                          <td width="55%" class="text-left date">
                            <span v-if="process.summons != null">22 de Oct, 2020</span>
                            <div v-else>
                              <input minlength="2" maxlength="2" class="input-1" type="text" placeholder="dd">
                              <input minlength="2" maxlength="2" class="input-1" type="text" placeholder="mm">
                              <input minlength="4" maxlength="4" class="input-1" type="text" placeholder="yyyy">
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Hora de la citación
                          </td>
                          <td width="30"></td>
                          <td class="text-left date">
                            <span v-if="process.summons != null">08:00 AM</span>
                            <div v-else>
                              <input minlength="2" maxlength="2" class="input-1" type="text" placeholder="HH">
                              <input minlength="2" maxlength="2" class="input-1" type="text" placeholder="MM">
                              <input minlength="4" maxlength="2" class="input-1" type="text" placeholder="AM/PM">
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Lugar de la citación
                          </td>
                          <td width="20"></td>
                          <td class="text-left">
                            <span v-if="process.summons != null">Oficina 213 - Cervecería Tocancipá</span>
                            <div v-else>
                              <label class="mr-5">
                                <input name="priority" type="text" class="input-1">
                              </label>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
              <b-card no-body class="mb-4" v-if="process.status == 1">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-2>
                    <span class="mx-4"></span>
                    Evidencia de entrega de la citación
                    <i class="fa fa-plus-square"></i>
                  </b-button>
                </b-card-header>
                <b-collapse
                  id="accordion-2"
                  accordion="my-accordion"
                  role="tabpanel"
                >
                  <b-card-body>
                    <b-card-text>
                      <table class="formTable w-100 mx-auto text-right">
                        <tr>
                          <td class="text-left">
                            <div >
                              <table class="n-padding w-100 no-border" border="1">
                                <thead>
                                  <tr>
                                    <td>Archivo</td>
                                    <td>Cargado por</td>
                                    <td>Fecha</td>
                                    <td>Acciones</td>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td><span class="icon icon-table mx-1"></span> Evidencia.pdf</td>
                                    <td>Sergio Bolaños</td>
                                    <td>8 Nov, 2020</td>
                                    <td class="text-center">
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div class="text-center">
                              <button class="btn add-to-list-2">
                                Añadir evidencia
                              </button>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
              <b-card no-body class="mb-4" v-if="process.status == 2">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-3>
                    <span class="mx-4" v-if="process.record != null"></span>
                    <span class="icon icon-table mx-4 icon-orange" v-else></span>
                      Acta de descargos firmada
                    <i class="fa fa-plus-square"></i>
                  </b-button>
                </b-card-header>
                <b-collapse
                  id="accordion-3"
                  accordion="my-accordion"
                  role="tabpanel"
                >
                  <b-card-body>
                    <b-card-text>
                      <table class="formTable w-100 mx-auto text-right">
                        <tr>
                          <td class="text-left">
                            <div >
                              <table class="n-padding w-100 no-border" border="1">
                                <thead>
                                  <tr>
                                    <td>Archivo</td>
                                    <td>Cargado por</td>
                                    <td>Fecha</td>
                                    <td>Acciones</td>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td><span class="icon icon-table mx-1"></span> Evidencia.pdf</td>
                                    <td>Sergio Bolaños</td>
                                    <td>8 Nov, 2020</td>
                                    <td class="text-center">
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div class="text-center">
                              <button class="btn add-to-list-2">
                                Añadir evidencia
                              </button>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
              <b-card no-body class="mb-4" v-if="process.status == 3">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-4>
                    <span class="icon icon-table mx-4 icon-green" v-if="process.penalty != null"></span>
                    <span class="icon icon-table mx-4 icon-orange" v-else></span>
                      Sanción
                    <i class="fa fa-plus-square"></i>
                  </b-button>
                </b-card-header>
                <b-collapse
                  id="accordion-4"
                  accordion="my-accordion"
                  role="tabpanel"
                >
                  <b-card-body>
                    <b-card-text>
                      <table class="formTable w-100 mx-auto text-right">
                        <tr class="">
                          <td valign="top">
                            Tipo de sanción
                          </td>
                          <td width="20"></td>
                          <td width="55%" class="text-left date">
                            <label v-bind:class="(process.penalty == null || process.penalty == 1)?'mr-5 w-100':'mr-5 w-100 label-disabled'" >
                              <input name="penalty" type="radio">
                              Llamado de atención
                            </label>
                            <label v-bind:class="(process.penalty == null || process.penalty == 2)?'mr-5 w-100':'mr-5 w-100 label-disabled'" >
                              <input name="penalty" type="radio">
                              Suspensión
                            </label>
                            <label v-bind:class="(process.penalty == null || process.penalty == 3)?'mr-5 w-100':'mr-5 w-100 label-disabled'" >
                              <input name="penalty" type="radio">
                              Terminación de contrato
                            </label>
                            <label v-bind:class="(process.penalty == null || process.penalty == 4)?'mr-5 w-100':'mr-5 w-100 label-disabled'" >
                              <input name="penalty" type="radio">
                              Ninguna
                            </label>
                          </td>
                        </tr>
                      </table>
                    </b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
              <b-card no-body class="mb-4" v-if="process.status == 3">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-5>
                    <span class="icon icon-table mx-4 icon-green" v-if="process.penaltyRecord != null"></span>
                    <span class="icon icon-table mx-4 icon-orange" v-else></span>
                      Evidencia de entrega de la sanción
                    <i class="fa fa-plus-square"></i>
                  </b-button>
                </b-card-header>
                <b-collapse
                  id="accordion-5"
                  accordion="my-accordion"
                  role="tabpanel"
                >
                  <b-card-body>
                    <b-card-text>
                      <table class="formTable w-100 mx-auto text-right">
                        <tr>
                          <td class="text-left">
                            <div >
                              <table class="n-padding w-100 no-border" border="1">
                                <thead>
                                  <tr>
                                    <td>Archivo</td>
                                    <td>Cargado por</td>
                                    <td>Fecha</td>
                                    <td>Acciones</td>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td><span class="icon icon-table mx-1"></span> Evidencia.pdf</td>
                                    <td>Sergio Bolaños</td>
                                    <td>8 Nov, 2020</td>
                                    <td class="text-center">
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div class="text-center">
                              <button class="btn add-to-list-2">
                                Añadir evidencia
                              </button>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
              <div class="alert alert-warning text-center mb-4" v-if="process.status == 4">
                <div v-if="process.resource != null">
                   Diego presentó un recurso de revisión, Relaciones Laborales enviara la respuesta al mismo en los próximos <span class="font-weight-bold">7 días</span>
                </div>
                <div v-else>
                   La notificación de la sanción fue entregada, si en <span class="font-weight-bold">7 días</span> Diego no presenta un recurso de revisión, el Business Partner podrá generar la <span class="font-weight-bold">carta de ejecución de la sanción y cerrar el proceso.</span>
                </div>
              </div>
              <b-card no-body class="mb-4" v-if="process.status == 4">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-6>
                    <span class="icon icon-table mx-4 icon-green" v-if="process.resource != null"></span>
                    <span class="icon icon-table mx-4 icon-orange" v-else></span>
                      Recurso de revisión
                    <i class="fa fa-plus-square"></i>
                  </b-button>
                </b-card-header>
                <b-collapse
                  id="accordion-6"
                  accordion="my-accordion"
                  role="tabpanel"
                >
                  <b-card-body>
                    <b-card-text>
                      <table class="formTable w-100 mx-auto text-right">
                        <tr>
                          <td class="text-left">
                            <div class="text-center font-size-12px" v-if="process.resource == null">
                              Aún no se ha cargado nigún recurso de revisión para este proceso
                            </div>
                            <div v-else>
                              <table class="n-padding w-100 no-border" border="1">
                                <thead>
                                  <tr>
                                    <td>Archivo</td>
                                    <td>Cargado por</td>
                                    <td>Fecha</td>
                                    <td>Acciones</td>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td><span class="icon icon-table mx-1"></span> Evidencia.pdf</td>
                                    <td>Sergio Bolaños</td>
                                    <td>8 Nov, 2020</td>
                                    <td class="text-center">
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div class="text-center" v-if="process.resource == null">
                              <button class="btn add-to-list-2">
                                Añadir evidencia
                              </button>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
              <b-card no-body class="mb-4" v-if="process.status == 4 && process.resource != null">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-7>
                    <span class="icon icon-table mx-4 icon-green" v-if="process.resourceResponse != null"></span>
                    <span class="icon icon-table mx-4 icon-orange" v-else></span>
                      Entrega de respuesta
                    <i class="fa fa-plus-square"></i>
                  </b-button>
                </b-card-header>
                <b-collapse
                  id="accordion-7"
                  accordion="my-accordion"
                  role="tabpanel"
                >
                  <b-card-body>
                    <b-card-text>
                      <table class="formTable w-100 mx-auto text-right">
                        <tr>
                          <td class="text-left">
                            <div class="text-center font-size-12px" v-if="process.resourceResponse == null">
                              Aún no se ha cargado nigún recurso de revisión para este proceso
                            </div>
                            <div v-else>
                              <table class="n-padding w-100 no-border" border="1">
                                <thead>
                                  <tr>
                                    <td>Archivo</td>
                                    <td>Cargado por</td>
                                    <td>Fecha</td>
                                    <td>Acciones</td>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td><span class="icon icon-table mx-1"></span> Evidencia.pdf</td>
                                    <td>Sergio Bolaños</td>
                                    <td>8 Nov, 2020</td>
                                    <td class="text-center">
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                      <a href="">
                                        <span class="icon icon-table mx-1"></span>
                                      </a>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div class="text-center" v-if="process.resourceResponse == null">
                              <button class="btn add-to-list-2">
                                Añadir evidencia
                              </button>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
            </div>
          </template>

        </div>
        <div class="col-md-6 pt-3 border-left">
          <Editor></Editor>
        </div>
        <!-- .col -->
      </div>
      <!-- .row -->
    </div>
    <!-- .layout-content -->
  </div>
  <!-- #page-onboarding -->
</template>

<script>
import MainBarMenu from "@/components/layouts/MainBarMenu.vue";
import Editor from "@/components/general/Editor.vue";
import { mapState } from "vuex";
import serverConfig from "./../../services/config";
import StepProgress from "@/components/general/StepProgress";

export default {
  name: "process",
  components: {
    MainBarMenu,
    Editor,
    StepProgress,
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      text: 'synth nesciunt you probably havent heard of them accusamus labore VHS.',
    };
  },
  beforeMount() {
    // this.user.core_role_id
  },

  computed: {
    ...mapState("modCore", ["user"]),
    ...mapState("modProcesses", ["process"]),
  },

  methods: {},
};
</script>
<style scoped>
.title-status{
  font-size: 14px;
}
</style>
