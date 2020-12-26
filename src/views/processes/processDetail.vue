<template>
  <div id="page-onboarding" class="processes d-flex">
    <MainBarMenu />

    <div class="layout-content container-fluid">
      <div class="row">
        <div class="col-md-6 pt-4">
          <h2 class="mb-4">REPORTE DISCIPLINARIO - RD{{ report.id }}</h2>
          <div class="row process-info mx-1 mb-5">
            <div class="col-md-3 p-2">
              <span class="icon icon-table mx-1"></span>
              INFORMACIÓN
            </div>
            <div class="col-md-5 p-2">
              <span class="mx-2"></span>
              <span class="icon icon-table mx-1"></span>
              Fecha inicio: {{ report.date_knowledge }}
            </div>
            <div class="col-md-4 p-2">
              <span class="icon icon-table mx-1"></span>
              Cervecería Tocancipá {{ report.site }}
            </div>
          </div>
          <template>
            <div class="accordion mx-auto" role="tablist">
              <b-card no-body class="mb-4">
                <b-card-header header-tag="header" class="p-0" role="tab">
                  <b-button class="bg-btn" block v-b-toggle.accordion-1>
                    <span class="mx-4"></span>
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
                            <span>{{
                              report.coordinator_detail.name
                            }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td>Fecha de conocimiento de la falta</td>
                          <td width="30"></td>
                          <td class="text-left date">
                            <span>{{ report.date_knowledge }}</span>
                          </td>
                        </tr>
                        <tr>
                          <td>Prioridad</td>
                          <td width="20"></td>
                          <td class="text-left">
                            <span v-if="report.util_priority_id === 11"
                              >Baja</span
                            >
                            <span v-if="report.util_priority_id === 12"
                              >Media</span
                            >

                            <span v-if="report.util_priority_id === 13"
                              >Alta</span
                            >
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
                                  v-for="employee in report.proce_employees"
                                  :key="employee.id"
                                >
                                  <td>{{ employee.core_employee.name }}</td>
                                  <td>{{ employee.core_employee.sharp_id }}</td>
                                  <td>
                                    {{ employee.core_employee.site.name }}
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
                    <span class="mx-4"></span>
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
                                    v-for="evidence in report.proce_evidences"
                                    :key="evidence.id"
                                  >
                                    <td>{{ evidence.name }}</td>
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
              <b-card no-body class="mb-4">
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
                                <tr
                                  v-for="employee in report.proce_employees"
                                  :key="employee.id"
                                >
                                  <td>{{ employee.core_employee.name }}</td>
                                  <td>{{ employee.core_employee.sharp_id }}</td>
                                  <td>
                                    {{ employee.core_employee.site.name }}
                                  </td>
                                  <td>
                                    <router-link to="/process">
                                      <span class="icon icon-table mx-1"></span>
                                      {{ employee.general_state.value }}
                                    </router-link>
                                  </td>
                                </tr>
                              </tbody>
                            </table>

                            <div v-if="user.core_role_id == '2'" class="well-process m-4 mt-5">
                                  
    <input type="checkbox" class="form-check-input" id="requestConcept">
    <label class="ml-2 form-check-label" for="requestConcept">Solicitar concepto de relaciones laborales:</label>
 
                            </div>
                            <div  v-if="user.core_role_id != '2'" class="well-process m-4 mt-5">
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

export default {
  name: "ProcessDetail",
  components: {
    MainBarMenu,
    Editor,
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      text:
        "synth nesciunt you probably havent heard of them accusamus labore VHS.",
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
        evidence: "*",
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
  created() {
    this.actGetReport(this.$route.params.id)
      .then((response) => {
        //console.log(response);
        this.report = response.data;
      })
      .catch((response) => {
        this.error.flag = true;
        this.error.class = "is-invalid";
        this.error.message = "No se pudo conectar al servicio: " + response;
      });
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
        this.selectedEmployees.length > 0
      ) {
        return false;
      } else {
        return true;
      }
    },
  },

  methods: {
    ...mapActions("modCore", ["actUser", "actBP"]),
    ...mapActions("modProcesses", ["actGetReport", "actSaveReportEvidence"]),
    sendReport() {
      this.report.date_knowledge =
        this.report.year + "-" + this.report.month + "-" + this.report.day;
      this.actSaveReport(this.report)
        .then((response) => {
          if (response.error) {
            this.error.flag = true;
            this.error.class = "is-invalid";
            this.error.message = "Ocurrio un error al guardar los datos";
          } else {
            this.report.id = response.data.id;
            this.uploadFiles();
            this.showModal(
              "El reporte disciplinario ha sido cargado con éxito, se te notificará cuando se genere la citación a la diligencia de descargos",
              0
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
      /*if(this.flagPath == 1){
        this.$router.push({ path: '/solicitudes' });
      }*/
    },
    selectFile() {
      //console.log(event.target.files);
      this.selectedFiles = [];
      this.selectedFiles.push(event.target.files[0]);
      this.uploadFiles();
      //window.location.reload();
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
