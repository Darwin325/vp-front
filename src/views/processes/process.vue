<template>
  <div id="page-onboarding" class="processes d-flex">
    <MainBarMenu />
    <div class="layout-content container-fluid">
      <div class="row">
        <div class="col-md-6 pt-4">
          <h2 class="mb-4">PROCESO DISCIPLINARIO - RD001</h2>
          <div class="row process-info-2 mx-1 mb-5">
            <p>
              Información del colaboradorsd
            </p>
            <div class="col-md-5 p-2">
              <span class="icon icon-table mx-1"></span>
              {{ employee.core_employee.name }}
            </div>
            <div class="col-md-7 p-2">
              <span class="icon icon-table mx-1"></span>
              Fecha de la presunta falta: {{ report.date_knowledge }}
            </div>
            <div class="col-md-2 p-2">
              <span class="icon icon-table mx-1"></span>
              {{ employee.core_employee.sharp_id }}
            </div>
            <div class="col-md-4 p-2">
              <span class="icon icon-table mx-1"></span>
              {{ employee.site }}
            </div>
            <div class="col-md-4 p-2">
              <span class="icon icon-table mx-1"></span>
              Sociedad: {{ employee.core_employee.society.name }}
            </div>
            <div class="col-md-2 p-2">
              <span class="icon icon-table mx-1"></span>
              UTIBAC
            </div>
          </div>
          <div class="title-status">
            <span class="font-weight-bold">Selecciona cada etapa</span> para ver su documentación
            <div style="position: relative;">
              <StepProgress :process="employee" :dateKnowledge="report.date_knowledge"></StepProgress>
            </div>
          </div>
          <br/>
          <br/>
          <br/>
          <br/>
          <br/>
          <br/>
          <div class="alert alert-warning text-center mb-4" v-if="process.status == 4">
            <div v-if="process.resource != null">
                Diego presentó un recurso de revisión, Relaciones Laborales enviara la respuesta al mismo en los próximos <span class="font-weight-bold">7 días</span>
            </div>
            <div v-else>
                La notificación de la sanción fue entregada, si en <span class="font-weight-bold">7 días</span> Diego no presenta un recurso de revisión, el Business Partner podrá generar la <span class="font-weight-bold">carta de ejecución de la sanción y cerrar el proceso.</span>
            </div>
          </div>
          <div class="alert alert-warning text-center mb-4" v-if="process.status == 2 && user.core_role_id != '2'">
            <div>
                Si necesitas ayuda para construir la entrevista puedes consultar el <b><u>reglamento de trabajo</u></b> o también el <b><u>repositorio de preguntas</u></b>
            </div>
          </div>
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
                            <span v-if="(employee.proce_citations.length != 0 || user.core_role_id != '2') && citation.reschedule == false">
                              {{ this.employee.proce_citations[this.employee.proce_citations.length -1].day }}
                            </span>
                            <div v-else>
                              <input v-model="citation.d" minlength="2" maxlength="2" class="input-1" type="text" placeholder="dd">
                              <input v-model="citation.m" minlength="2" maxlength="2" class="input-1" type="text" placeholder="mm">
                              <input v-model="citation.y" minlength="4" maxlength="4" class="input-1" type="text" placeholder="yyyy">
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Hora de la citación
                          </td>
                          <td width="30"></td>
                          <td class="text-left date">
                            <span v-if="(employee.proce_citations.length != 0 || user.core_role_id != '2') && citation.reschedule == false">
                              {{ employee.proce_citations[employee.proce_citations.length -1].hour }}
                            </span>
                            <div v-else>
                              <input v-model="citation.h" minlength="2" maxlength="2" class="input-1" type="text" placeholder="HH">
                              <input v-model="citation.s" minlength="2" maxlength="2" class="input-1" type="text" placeholder="MM">
                              <input v-model="citation.am_pm" minlength="4" maxlength="2" class="input-1" type="text" placeholder="AM/PM">
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Lugar de la citación
                          </td>
                          <td width="20"></td>
                          <td class="text-left">
                            <span v-if="(employee.proce_citations.length != 0 || user.core_role_id != '2') && citation.reschedule == false">
                              {{ this.employee.proce_citations[this.employee.proce_citations.length -1].where }}
                            </span>
                            <div v-else>
                              <label class="mr-5">
                                <input v-model="citation.post.where" name="priority" type="text" class="input-1">
                              </label>
                            </div>
                          </td>
                        </tr>
                        <tr v-if="employee.proce_state_id <= 2 && citation.reschedule == true">
                          <td>
                            Soporte
                          </td>
                          <td width="20"></td>
                          <td class="text-left">
                            <span v-if="process.summons != null || (user.core_role_id != '5' && user.core_role_id != '2')">Oficina 213 - Cervecería Tocancipá</span>
                            <div v-else>
                              <label class="mr-5 input-file">
                                <i><b>Haz clic aquí</b> para cargar el soporte</i> 
                              </label>
                            </div>
                          </td>
                        </tr>
                        <tr v-if="user.core_role_id == '2'">
                          <td colspan="3" class="text-center">
                            <a href="javascript:void(0)" @click="citationReschedule()" class="btn-save" v-if="this.employee.proce_citations.length != 0 && citation.reschedule == false">
                              Reagendar
                            </a>
                            <div v-else>
                              <a href="javascript:void(0)" class="btn-save mr-3 text-red" @click="citationReschedule()" v-if="citation.reschedule == true">
                                Cancelar
                              </a>                            
                              <a href="javascript:void(0)" class="btn-save" @click="citationSave()" >
                                <span class="icon icon-table mx-1"></span>
                                Guardar
                              </a>                            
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
                    Historial de citaciones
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
                                    <td v-if="user.core_role_id != '2'">Archivo</td>
                                    <td v-if="user.core_role_id != '2'">Cargado por</td>
                                    <td>Fecha</td>
                                    <td v-if="user.core_role_id == '2'">Estado</td>
                                    <td>Acciones</td>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td v-if="user.core_role_id != '2'"><span class="icon icon-table mx-1"></span> Evidencia.pdf</td>
                                    <td v-if="user.core_role_id != '2'">Sergio Bolaños</td>
                                    <td>8 Nov, 2020</td>
                                    <td v-if="user.core_role_id == '2'">Agendada</td>
                                    <td class="text-center">
                                      <div v-if="user.core_role_id == '2'">
                                        <a href="">
                                          <span class="icon icon-table mx-1"></span>
                                          <u>Evidencia</u>
                                        </a>
                                        <a href="">
                                          <span class="icon icon-table mx-1 ml-3"></span>
                                          <u>Cancelar</u>
                                        </a>
                                        <a href="">
                                          <span class="icon icon-table mx-1 ml-3"></span>
                                          <u>Reagendar</u>
                                        </a>
                                      </div>
                                      <div v-else>
                                        <a href="">
                                          <span class="icon icon-table mx-1"></span>
                                        </a>
                                        <a href="">
                                          <span class="icon icon-table mx-1"></span>
                                        </a>
                                      </div>
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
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
                            <div v-if="process.record != null">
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
                            <div v-else>
                              <div v-if="user.core_role_id != '2'">
                                <div class="border-gray ">
                                  <div class="row">
                                    <div class="col-md-6 pt-3">
                                      <span class="icon icon-table mx-4 "></span>
                                      ActaFirmada.pdf
                                    </div>
                                    <div class="col-md-6">
                                      <div class="p-3">
                                        <div class="input-file-2 text-gray font-size-12px">
                                          Arrastra el acta de la diligencia o haz <span class="text-blue">click aquí</span>.
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div class="text-gray p-4 text-center" v-else>
                                Aún no se ha cargado nigún recurso de revisión para este proceso
                              </div>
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
                          </td>
                        </tr>
                      </table>
                    </b-card-text>
                  </b-card-body>
                </b-collapse>
              </b-card>
              <QuestionRepository></QuestionRepository>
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
          <div v-if="process.status == 2">
            <div class="row">
              <div class="col-md-4">
                <h3>
                  Entrevista
                </h3>
              </div>
              <div class="col-md-8 text-right">
                <p>Última actualización: 9 de Noviembre, 2020</p>
              </div>
            </div>
            <div class="get-opinion" v-if="user.core_role_id != '2'">
              <label>
                <input type="checkbox">
                Solicitar asesoría para las preguntas:
              </label>
            </div>
          </div>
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
import { mapActions, mapState } from "vuex";
import serverConfig from "./../../services/config";
import StepProgress from "@/components/general/StepProgress";
import QuestionRepository from "@/components/general/QuestionRepository";

export default {
  name: "process",
  components: {
    MainBarMenu,
    Editor,
    StepProgress,
    QuestionRepository
  },
  data() {
    return {
      serverPath: serverConfig.permisosURL,
      text: 'synth nesciunt you probably havent heard of them accusamus labore VHS.',
      reportId: 0,
      id: 0,  
      citation: {
        y: "",
        m: "",
        d: "",
        h: "",
        s: "",
        i: "00",
        am_pm: "",
        post: {
          date: "",
          where: "",
          letter: "** Letter  ** " + Math.random(),
          proce_employee_id: "",
        },
        reschedule: false,
      },
    };
  },
  beforeMount() {
    this.id = this.$route.params.id;
    this.reportId = this.$route.params.report;
    this.actGetReport(this.reportId);
    this.actGetEmployee(this.id);
  },

  computed: {
    ...mapState("modCore", ["user"]),
    ...mapState("modProcessEmployee", [
                                    "process", 
                                    "employee", 
                                    "report",
                                    ]),

  },

  methods: {
    ...mapActions("modProcessEmployee", [
                                        "actGetEmployee",
                                        "actGetReport",
                                        "actAddCitation",
                                        ]),
    citationSave(){
      this.citation.post.proce_employee_id = this.id;
      var hh = this.citation.h + "";
      var pm = this.citation.am_pm;
      if(pm.toLowerCase() == 'pm'){
        hh = (hh * 1) + 12;
      }
      this.citation.post.date = this.citation.y + '-' + this.citation.m + '-' + this.citation.d + ' ' + hh + ':' + this.citation.s + ':' + this.citation.i;

      this.actAddCitation(this.citation.post);
      this.citationReschedule();
    },
    citationReschedule (){
      this.citation.reschedule = !this.citation.reschedule;
    }
    
  },
};
</script>
<style scoped>
.title-status{
  font-size: 14px;
}
</style>
