<template>
  <div id="page-onboarding" class="processes d-flex">
    <MainBarMenu />

    <div class="layout-content container-fluid">
      <div class="row">
        <div class="col-md-6 pt-4">
          <h2 class="mb-4">
            <span v-if="process.id == 0">NUEVO</span> REPORTE DISCIPLINARIO -
            ID001
          </h2>
          <div class="row process-info mx-1 mb-5" v-if="process.id != 0">
            <div class="col-md-3 p-2">
              <span class="icon icon-table mx-1"></span>
              INFORMACIÓN
            </div>
            <div class="col-md-5 p-2">
              <span class="mx-2"></span>
              <span class="icon icon-table mx-1"></span>
              Fecha inicio: 12 de NOV, 2020
            </div>
            <div class="col-md-4 p-2">
              <span class="icon icon-table mx-1"></span>
              Cervecería Tocancipá
            </div>
          </div>
          <template>
            <div class="accordion mx-auto" role="tablist">
              <b-card no-body class="mb-4">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-1>
                    <span class="mx-4" v-if="process.id != 0"></span>
                    <span
                      class="icon icon-table mx-4 icon-orange"
                      v-else
                    ></span>
                    Datos generales del reporte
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
                          <td>Business Partner</td>
                          <td width="20"></td>
                          <td width="55%" class="text-left">
                            <span v-if="process.id != 0">Sergio Bolaños</span>
                            <vue-bootstrap-typeahead
                              v-else
                              class="typehead"
                              placeholder="Selecciona un Business Partner"
                              :data="[
                                'Canada',
                                'USA',
                                'Mexico',
                                'Mexico2',
                                'Mexico3',
                                'Mexico4',
                                'Mexico5',
                                'Mexico6',
                                'Mexico3',
                                'Mexico4',
                                'Mexico5',
                                'Mexico6',
                                'Mexico3',
                                'Mexico4',
                                'Mexico5',
                                'Mexico6',
                              ]"
                            />
                          </td>
                        </tr>
                        <tr>
                          <td>Fecha de conocimiento de la falta</td>
                          <td width="30"></td>
                          <td class="text-left date">
                            <span v-if="process.id != 0">07-Nov-2020</span>
                            <div v-else>
                              <input
                                minlength="2"
                                maxlength="2"
                                class="input-1"
                                type="text"
                                placeholder="dd"
                              />
                              <input
                                minlength="2"
                                maxlength="2"
                                class="input-1"
                                type="text"
                                placeholder="mm"
                              />
                              <input
                                minlength="4"
                                maxlength="4"
                                class="input-1"
                                type="text"
                                placeholder="yyyy"
                              />
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>Prioridad</td>
                          <td width="20"></td>
                          <td class="text-left">
                            <span v-if="process.id != 0">Alta</span>
                            <div v-else>
                              <label class="mr-5">
                                <input name="priority" type="radio" />
                                Alta
                              </label>
                              <label class="mr-5">
                                <input name="priority" type="radio" />
                                Media
                              </label>
                              <label class="mr-5">
                                <input name="priority" type="radio" />
                                Leve
                              </label>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td valign="top">Colaboradores relacionados</td>
                          <td width="20"></td>
                          <td class="text-left">
                            <table class="n-padding w-100" border="1">
                              <thead>
                                <tr>
                                  <td>Nombre</td>
                                  <td>ID Sharp</td>
                                  <td>Site</td>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>Diego Camilo Franco C</td>
                                  <td>36805635</td>
                                  <td>Tocancipá</td>
                                </tr>
                                <tr v-if="process.id == 0">
                                  <td colspan="3">
                                    <vue-bootstrap-typeahead
                                      class="typehead typehead-n-border typehead-relative"
                                      placeholder="Busca un colaborador..."
                                      :data="[
                                        'Canada',
                                        'USA',
                                        'Mexico',
                                        'Mexico2',
                                        'Mexico3',
                                        'Mexico4',
                                        'Mexico5',
                                        'Mexico6',
                                        'Mexico3',
                                        'Mexico4',
                                        'Mexico5',
                                        'Mexico6',
                                        'Mexico3',
                                        'Mexico4',
                                        'Mexico5',
                                        'Mexico6',
                                      ]"
                                    />
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      </table>
                    </b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
              <b-card no-body class="mb-4">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-2>
                    <span class="mx-4" v-if="process.id != 0"></span>
                    <span
                      class="icon icon-table mx-4 icon-orange"
                      v-else
                    ></span>
                    Evidencias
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
                        <tr v-if="user.core_role_id == '2'">
                          <td valign="top">
                            Solicitar evidencia adicional
                          </td>
                          <td width="20"></td>
                          <td class="text-left">
                            <div class="form-group">
                              <textarea
                                class="form-control border-gray"
                                rows="4"
                                placeholder="Detalla el tipo de evidencia que necesitas..."
                              ></textarea>
                            </div>
                            <p>Coordinador: Sergio Bolaños</p>
                          </td>
                        </tr>
                        <tr>
                          <td v-if="process.id == 0" valign="top">
                            Evidencias anexas al reporte
                          </td>
                          <td v-if="process.id == 0" width="20"></td>
                          <td class="text-left">
                            <div
                              v-bind:class="
                                process.id == 0 ? 'border-gray' : ''
                              "
                            >
                              <table
                                class="n-padding w-100 no-border"
                                border="1"
                              >
                                <thead>
                                  <tr>
                                    <td>Archivo</td>
                                    <td>Cargado por</td>
                                    <td v-if="process.id != 0">Fecha</td>
                                    <td>Acciones</td>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td>Evidencia.jpg</td>
                                    <td>Sergio Bolaños</td>
                                    <td v-if="process.id != 0">8 Nov, 2020</td>
                                    <td class="text-center">
                                      <a href="">
                                        <span
                                          class="icon icon-table mx-1"
                                        ></span>
                                      </a>
                                      <a href="">
                                        <span
                                          class="icon icon-table mx-1"
                                        ></span>
                                      </a>
                                      <a href="">
                                        <span
                                          class="icon icon-table mx-1"
                                        ></span>
                                      </a>
                                    </td>
                                  </tr>
                                  <tr>
                                    <td>Evidencia.mp4</td>
                                    <td>Sergio Sergio Bolaños Bolaños</td>
                                    <td v-if="process.id != 0">8 Nov, 2020</td>
                                    <td class="text-center">
                                      <a href="">
                                        <span
                                          class="icon icon-table mx-1"
                                        ></span>
                                      </a>
                                      <a href="">
                                        <span
                                          class="icon icon-table mx-1"
                                        ></span>
                                      </a>
                                      <a href="">
                                        <span
                                          class="icon icon-table mx-1"
                                        ></span>
                                      </a>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <div
                              v-bind:class="
                                process.id == 0 ? 'text-right' : 'text-center'
                              "
                            >
                              <button
                                v-bind:class="
                                  process.id == 0
                                    ? 'add-to-list btn'
                                    : 'btn add-to-list-2'
                                "
                              >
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
              <b-card no-body class="mb-4" v-if="process.id != 0">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-3>
                    <span class="mx-4"></span>
                    Procesos disciplinarios asociados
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
                        <tr class="">
                          <td>
                            <table
                              class="n-padding w-100 no-border text-left"
                              border="1"
                            >
                              <thead>
                                <tr>
                                  <td>Nombre</td>
                                  <td>ID Sharp</td>
                                  <td>Site</td>
                                  <td>Proceso</td>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>Diego Camilo Franco C</td>
                                  <td>368293845</td>
                                  <td>Tocancipá</td>
                                  <td>
                                    <router-link to="/process">
                                      <span class="icon icon-table mx-1"></span>
                                      Sin iniciar
                                    </router-link>
                                  </td>
                                </tr>
                                <tr>
                                  <td>Juan David Pérez</td>
                                  <td>368293845</td>
                                  <td>Tocancipá</td>
                                  <td>
                                    <router-link to="/process">
                                      <span class="icon icon-table mx-1"></span>
                                      Sin iniciar
                                    </router-link>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="well-process m-4 mt-5">
                              <div>Concepto de relaciones laborales:</div>
                              <p class="mt-3">
                                <span class="font-weight-bold"
                                  >Diego Camilo Franco C:</span
                                >
                                Iniciar proceso disciplinario
                              </p>
                              <p>
                                <span class="font-weight-bold"
                                  >Juan David Pérez:</span
                                >
                                Cerrar proceso disciplinario
                              </p>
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
          <div v-if="process.id == 0">
            <div class="text-center">
              <button class="btn btn-principal" disabled>
                <span class="icon icon-table mr-4"></span>
                Cargar reporte disciplinario
              </button>
            </div>
            <div class="text-center">
              <b-button v-b-modal.modal-1 class="btn btn-principal">
                <span class="icon icon-table mr-4"></span>
                Cargar reporte disciplinario
              </b-button>
              <div>
                <b-modal id="modal-1" hide-footer hide-header>
                  <p class="my-4 text-center">
                    <img
                      class="mb-4"
                      width="70"
                      src="@/assets/images/processes/modal-check.png"
                      alt="check"
                    />
                    <br />
                    el reporte disciplinario ha sido cargado con éxito, se te
                    notificará cuando se genere la citación a la diligencia de
                    descargos
                  </p>
                  <div class="processes text-center mb-5">
                    <button class="btn btn-principal">Continuar</button>
                  </div>
                </b-modal>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 pt-3 border-left">
          <div class="tab">Reporte</div>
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

export default {
  name: "HomeProcesses",
  components: {
    MainBarMenu,
    Editor,
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      text:
        "synth nesciunt you probably havent heard of them accusamus labore VHS.",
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
.tab {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 2px 20px;
  margin-bottom: 5px;
  width: 100px;
  height: 28px;
  background: rgba(28, 103, 118, 0.45);
  border-radius: 5px 5px 0px 0px;
}
</style>
