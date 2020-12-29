<template>
  <div id="page-onboarding" class="processes d-flex">
    <MainBarMenu />

    <div class="layout-content container-fluid">
      <!--HeadingUser></HeadingUser-->
      <div class="row">
        <div class="col-md-6 pt-4">
          <h2 class="mb-4">NUEVO REPORTE DISCIPLINARIO</h2>
          <template>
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
                            <span v-if="user.core_role_id != '2'"
                              >Business Partner</span
                            ><span v-else>Coordinador</span>
                          </td>
                          <td width="20"></td>
                          <td width="55%" class="text-left">
                            <span v-if="user.core_role_id != '2'">{{
                              businessPartner.name
                            }}</span>
                            <vue-bootstrap-typeahead
                              v-else
                              class="typehead typehead-n-border typehead-relative"
                              placeholder="Selecciona un coordinador..."
                              v-model="coordinatorSearch"
                              :data="listCoordinators"
                              @hit="selectedCoordinator($event)"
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
                                v-model="report.day"
                              />
                              <input
                                minlength="2"
                                maxlength="2"
                                class="input-1"
                                type="text"
                                placeholder="mm"
                                v-model="report.month"
                              />
                              <input
                                minlength="4"
                                maxlength="4"
                                class="input-1"
                                type="text"
                                placeholder="yyyy"
                                v-model="report.year"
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
                                <input
                                  name="priority"
                                  type="radio"
                                  value="13"
                                  v-model="report.util_priority_id"
                                />
                                Alta
                              </label>
                              <label class="mr-5">
                                <input
                                  name="priority"
                                  type="radio"
                                  value="12"
                                  v-model="report.util_priority_id"
                                />
                                Media
                              </label>
                              <label class="mr-5">
                                <input
                                  name="priority"
                                  type="radio"
                                  value="11"
                                  v-model="report.util_priority_id"
                                />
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
                                <tr
                                  v-for="employee in selectedEmployees"
                                  :key="employee.id"
                                >
                                  <td>{{ employee.name }}</td>
                                  <td>{{ employee.sharp_id }}</td>
                                  <td>{{ employee.site.name }}</td>
                                </tr>
                                <!--tr v-if="process.id == 0">
                                  <td colspan="3"></td>
                                </tr-->
                              </tbody>
                            </table>
                            <vue-bootstrap-typeahead
                              class="typehead typehead-n-border typehead-relative"
                              placeholder="Busca un colaborador..."
                              v-model="employeeSearch"
                              :data="listEmployeesCoordinator"
                              @hit="selectedEmployee($event)"
                              ref="employeeAutocomplete"
                            />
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
                          <td valign="top">Solicitar evidencia adicional</td>
                          <td width="20"></td>
                          <td class="text-left">
                            <div class="form-group">
                              <textarea
                                class="form-control border-gray"
                                rows="4"
                                placeholder="Detalla el tipo de evidencia que necesitas..."
                                v-model="report.evidence"
                              ></textarea>
                            </div>
                            <p>Coordinador: {{ coordinatorSearch }}</p>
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
                                  <tr
                                    v-for="(file, index) in selectedFiles"
                                    :key="index"
                                  >
                                    <td>{{ file.name }}</td>
                                    <td>{{ user.name }}</td>
                                    <!--td v-if="process.id != 0">8 Nov, 2020</td-->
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
                              <label
                                :class="
                                  process.id == 0
                                    ? 'add-to-list btn'
                                    : 'btn add-to-list-2'
                                "
                              >
                                <input type="file" @change="selectFile" />
                                Añadir evidencia
                              </label>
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
              <b-button
                class="btn btn-principal"
                :disabled="validData === true"
                @click="sendReport"
              >
                <span class="icon icon-table mr-4"></span>
                Cargar reporte disciplinario
              </b-button>

              <div>
                <b-modal ref="my-modal" hide-footer hide-header>
                  <p class="my-4 text-center">
                    <img
                      class="mb-4"
                      width="70"
                      src="@/assets/images/processes/modal-check.png"
                      alt="check"
                    />
                    <br />
                    {{ this.msjModal }}
                  </p>
                  <div class="processes text-center mb-5">
                    <button class="btn btn-principal" @click="hideModal">
                      Continuar
                    </button>
                  </div>
                </b-modal>
              </div>
            </div>
            <div class="text-center">
              <small v-show="error.flag" class="alert-danger">{{
                error.message
              }}</small>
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
import { mapState, mapActions } from "vuex";
import serverConfig from "./../../services/config";
//import HeadingUser from "@/components/user/HeadingUser.vue";

export default {
  name: "HomeProcesses",
  components: {
    MainBarMenu,
    Editor,
    //HeadingUser,
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      text:
        "synth nesciunt you probably havent heard of them accusamus labore VHS.",
      coordinatorSearch: "",
      coordinatorsBP: [],
      listCoordinators: [],
      employeeSearch: "",
      employeesCoordinator: [],
      listEmployeesCoordinator: [],
      selectedEmployees: [],
      report: {
        id: "",
        day: "",
        month: "",
        year: "",
        date_knowledge: "",
        evidence: "",
        letter: "*",
        coordinator: 0,
        business_partner: 0,
        util_priority_id: "",
      },
      error: {
        flag: false,
        class: "",
        message: "",
      },
      msjModal: "",
      selectedFiles: [],
    };
  },
  async created() {
    this.actBP();

    await this.getEmployees(this.user.sharp_id);

    if (this.user.core_role_id == 2) {
      this.coordinatorsBP = await this.actCoordinatorsByBP(this.user.id);
      //console.log('coordinator', this.coordinatorsBP);

      this.listCoordinators = this.coordinatorsBP.map((employee) => {
        return employee.name;
      });
    } else {
      this.report.coordinator = this.user.id;
    }

    this.report.business_partner = this.userData.site.business_partner;
  },

  computed: {
    ...mapState("modCore", ["user", "userData", "businessPartner"]),
    ...mapState("modProcesses", ["process"]),
    validData() {
      if (
        this.report.util_priority_id &&
        this.report.day &&
        this.report.month &&
        this.report.year &&
        this.report.year.length === 4 &&
        this.selectedEmployees.length > 0 &&
        (this.selectedFiles.length > 0 || this.report.evidence)
      ) {
        return false;
      } else {
        return true;
      }
    },
  },

  methods: {
    ...mapActions("modCore", ["actUser", "actBP"]),
    ...mapActions("modProcesses", [
      "actEmployeesByCoordinator",
      "actSaveReport",
      "actSaveReportEvidence",
      "actSaveReportEmployees",
      "actCoordinatorsByBP",
    ]),
    async getEmployees(id) {
      this.employeesCoordinator = await this.actEmployeesByCoordinator(id);
      this.listEmployeesCoordinator = this.employeesCoordinator.map(
        (employee) => {
          return employee.name;
        }
      );
    },
    selectedEmployee(event) {
      if (!this.selectedEmployees.find((employee) => employee.name === event)) {
        const employee = this.employeesCoordinator.find(
          (employee) => employee.name === event
        );
        this.selectedEmployees.push(employee);
      }
      this.employeeSearch = "";
      this.$refs.employeeAutocomplete.inputValue = "";
    },
    selectedCoordinator(event) {
      const employee = this.coordinatorsBP.find(
        (employee) => employee.name === event
      );
      this.report.coordinator = employee.id;
      this.getEmployees(employee.sharp_id);
    },
    sendReport() {
      this.report.date_knowledge =
        this.report.year + "-" + this.report.month + "-" + this.report.day;
      this.report.evidence = this.report.evidence || "*";
      this.actSaveReport(this.report)
        .then(async (response) => {
          if (response.error) {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message = "Ocurrio un error al guardar los datos";
          } else {
            this.report.id = response.data.id;
            await this.uploadFiles();
            await this.saveEmployees();
            this.showModal(
              "El reporte disciplinario ha sido cargado con éxito, se te notificará cuando se genere la citación a la diligencia de descargos",
              1
            );
          }
        })
        .catch((response) => {
          this.error.flag = true;
          this.error.class = "is-invalid";
          this.error.message =
            "Ocurrio un error al actualizar los datos: " + response;
        });
    },
    showModal(msj, flag) {
      this.msjModal = msj;
      this.flagPath = flag;
      this.$refs["my-modal"].show();
    },
    hideModal() {
      this.$refs["my-modal"].hide();
      if (this.flagPath == 1) {
        this.$router.push({ path: "/processDetail/" + this.report.id });
      }
    },
    selectFile() {
      //console.log(event.target.files);
      this.selectedFiles.push(event.target.files[0]);
    },
    uploadFiles() {
      //this.message = "";
      for (let i = 0; i < this.selectedFiles.length; i++) {
        this.upload(i, this.selectedFiles[i]);
      }
    },
    upload(idx, file) {
      let formData = new FormData();

      formData.append("file", file);
      formData.append("proce_report_id", this.report.id);

      this.actSaveReportEvidence(formData)
        .then(() => {
          //this.showModal("El derecho de petición se registró correctamente", 0);
        })
        .catch((response) => {
          this.error.flag = true;
          this.error.class = "is-invalid";
          this.error.message =
            "Ocurrio un error al actualizar los datos: " + response;
        });
      /*this.progressInfos[idx] = { percentage: 0, fileName: file.name };

      UploadService.upload(file, (event) => {
        this.progressInfos[idx].percentage = Math.round(100 * event.loaded / event.total);
      })
        .then((response) => {
          let prevMessage = this.message ? this.message + "\n" : "";
          this.message = prevMessage + response.data.message;

          return UploadService.getFiles();
        })
        .then((files) => {
          this.fileInfos = files.data;
        })
        .catch(() => {
          this.progressInfos[idx].percentage = 0;
          this.message = "Could not upload the file:" + file.name;
        });*/
    },
    async saveEmployees() {
      //this.message = "";
      for (let i = 0; i < this.selectedEmployees.length; i++) {
        await this.actSaveReportEmployees({
          proce_report_id: this.report.id,
          core_employee_id: this.selectedEmployees[i].id,
        });
      }
    },
  },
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

input[type="file"] {
  opacity: 0;
  filter: alpha(opacity=0);
  display: block;
  width: 360px;
  height: 200px;
  position: absolute;
  cursor: pointer;
}
</style>
