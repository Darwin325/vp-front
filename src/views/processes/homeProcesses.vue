<template>
  <div id="page-onboarding" class="processes d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <div class="row">
        <div class="col-md-7 pt-4">
          <h2 class="mb-5">NUEVO REPORTE DISCIPLINARIO - ID001</h2>
          <template >
            <div class="accordion mx-auto" role="tablist">
              <b-card no-body class="mb-4">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-1>
                    <span class="icon icon-table mx-4 icon-orange"></span> 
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
                          <td>
                            Business Partner
                          </td>
                          <td width="20"></td>
                          <td width="55%" class="text-left">
                            <vue-bootstrap-typeahead 
                              class="typehead"
                              placeholder="Selecciona un Business Partner"
                              :data="['Canada', 'USA',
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
                          <td>
                            Fecha de conocimiento de la falta
                          </td>
                          <td width="30"></td>
                          <td class="text-left date">
                            <input minlength="2" maxlength="2" class="input-1" type="text" placeholder="dd">
                            <input minlength="2" maxlength="2" class="input-1" type="text" placeholder="mm">
                            <input minlength="4" maxlength="4" class="input-1" type="text" placeholder="yyyy">
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Prioridad
                          </td>
                          <td width="20"></td>
                          <td class="text-left">
                            <label class="mr-5">
                              <input name="priority" type="radio">
                              Alta
                            </label>
                              <label class="mr-5">
                              <input name="priority" type="radio">
                              Media
                            </label>
                              <label class="mr-5">
                              <input name="priority" type="radio">
                              Leve
                            </label>
                          </td>
                        </tr>
                        <tr>
                          <td valign="top">
                            Colaboradores relacionados
                          </td>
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
                                <tr>
                                  <td colspan="3">
                                    <vue-bootstrap-typeahead 
                                      class="typehead typehead-n-border typehead-relative"
                                      placeholder="Selecciona un Business Partner"
                                      :data="['Canada', 'USA',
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
                    <span class="icon icon-table mx-4 icon-orange"></span> 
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
                    <b-card-text>{{ text }}</b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
            </div>
          </template>
        </div>
        <div class="col-md-5 pt-3 border-left">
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
    Editor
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
  },

  methods: {},
};
</script>
<style scoped>

</style>