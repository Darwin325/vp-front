<template>
  <div id="tablesSve6Risk" class="mt-5 col-12">
    <!-- TABLAS DE GES -->

    <div v-if="tables">
      <div class="d-flex col-6 buttons-tables justify-content-end float-right">
        <b-button
          v-b-toggle.filtroTablesSve
          class="buttonColapse d-flex align-items-center float-right"
        >
          <div class="m-3 d-flex align-items-center justify-content-between">
            <p class="m-0 pr-2">Filtro</p>
            <img
              class="centerImg1 arrow"
              src="@/assets/images/icons/filter_list.svg"
              width="15px"
            />
          </div>
        </b-button>
        <button
          v-if="!risk"
          @click="createNewGES()"
          class="btn-create new-responsive ml-3"
        >
          Agregar nuevo GES<span>+</span>
        </button>
      </div>
      <div class="mb-5">
        <button
          class="navButtons"
          :class="navButtonSelect[0]"
          @click="changeTable('adm')"
        >
          GES Administrativo
        </button>
        <button
          class="navButtons"
          :class="navButtonSelect[1]"
          @click="changeTable('opt')"
        >
          GES Operativo
        </button>
      </div>
      <b-collapse id="filtroTablesSve" class="col-12 mt-4 py-5 filter">
        <!-- <div class=" d-flex flex-wrap">
                            <div class="col-xl-5 col-sm-10 my-3">
                                <h3>Busqueda:</h3>
                                <input v-model="filter" @keydown="startTipyng()" @keyup="finishTipyng()" type="text" class="form-control my-3 input-vp2" placeholder="Busqueda por Nombre o punto de venta">
                            </div>
                            <div class="col-xl-5 col-sm-10">
                                <h3>Estado de novedad:</h3>
                                <div class="d-flex flex-wrap">
                                    <div class="m-3 d-flex align-items-center">
                                        <input v-model="filterSelected" type="radio" v-on:change="filterStatus()" id="approved" name="approved" value="approved">
                                        <label for="approved">
                                            <span class="status mt-4 p-3" style="background-color:#EDF9F0">
                                                <img class="centerImg1 mr-3"  src="@/assets/images/icons/check.svg" width="20px">Cargado
                                            </span>
                                        </label>
                                    </div>
                                    <div class="m-3 d-flex align-items-center">
                                        <input v-model="filterSelected" type="radio" v-on:change="filterStatus()" id="pending" name="pending" value="pending">
                                        <label for="pending">
                                            <span class="status mt-4 p-3" style="background-color:#FFF4EC">
                                                <img class="centerImg1 mr-3"  src="@/assets/images/icons/orange-clock.svg" width="20px">Pendiente
                                            </span>
                                        </label>
                                    </div>
                                    <div class="m-3 d-flex align-items-center">
                                        <input v-model="filterSelected" type="radio" v-on:change="filterStatus()" id="pending" name="pending" value=""> <p class="m-0">Todos</p>
                                    </div>
                                </div>
                            </div>
                        </div> -->
      </b-collapse>
      <div class="mt-5" v-if="loading" id="loader"></div>
      <div v-else>
        <b-table
          :items="dataTable.rows"
          :fields="dataTable.fields"
          hover
          select-mode="single"
          selectable
          class="col-12 mt-2 table-views"
          @row-selected="onRowSelected"
        >
          <template #cell(type)="row">
            <span
              class="status"
              :style="'background-color:' + row.item.type.color"
            >
              <img
                class="centerImg1 mr-1"
                :src="require('@/assets/images/icons/' + row.item.type.icon)"
                width="20px"
              />
              {{ row.item.type.text }}
            </span>
          </template>
        </b-table>
        <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
          <Pagination
            :data="tableGES"
            :limit="10"
            @pagination-change-page="loadRowsPag"
          ></Pagination>
        </div>
      </div>
    </div>

    <!-- GES INDIVIDUAL -->

    <div v-if="!tables">
      <button
        class="mt-4 p-2 d-flex align-items-center back"
        @click="backTables"
      >
        <span class="icon-arrow-left2 mr-4"></span>
        <p class="mb-0 d-none d-lg-block">Volver a la lista de GES</p>
      </button>
      <div class="mt-5" v-if="loading" id="loader"></div>
      <div v-else>
        <div class="infoGES p-5">
          <div class="d-flex justify-content-between">
            <div>
              <p class="font-weight-bold font-italic" style="font-size:14px">
                GES {{ gesInfo.type }}
              </p>
              <h2>{{ gesInfo.name }}</h2>
            </div>
            <button v-if="!risk" @click="editGes()" class="btn-create new-responsive ml-3">
              Editar Ges
              <span class="icon-pencil ml-3" style="font-size:16px"> </span>
            </button>
            <button v-if="risk" @click="$bvModal.show('modal-employees'),getEmployeesTable(gesInfo.id)" class="btn-create new-responsive ml-3">
              Ver trabajadores
              <img
                  class="centerImg1 ml-3"
                  src="@/assets/images/icons/people-white.svg"
                  width="20px"
               />
            </button>
          </div>
          <div class="d-flex flex-wrap numbersGES col-12 p-0 mt-4">
            <div class="col-3 p-0">
              <p>Total de personas</p>
              <div class="d-flex align-items-center">
                <h2 class="font-weight-bold m-0">{{ gesInfo.total_employees }}</h2>
                <img
                  class="centerImg1 ml-3"
                  src="@/assets/images/icons/people.svg"
                  width="20px"
                />
              </div>
            </div>
            <div v-if="!newCalification" class="col-3 p-0">
              <p>Personas con Diagnósticos</p>
              <div class="d-flex align-items-center">
                <h2 class="font-weight-bold m-0">{{ gesInfo.total_diseases }}</h2>
                <img
                  class="centerImg1 ml-3"
                  src="@/assets/images/icons/stethoscope.svg"
                  width="20px"
                />
              </div>
            </div>
            <div v-if="!newCalification" class="col-3 p-0">
              <p>IPT Requeridas por GES</p>
              <div class="d-flex align-items-center">
                <h2 class="font-weight-bold m-0">{{ gesInfo.ipts }}</h2>
                <img
                  class="centerImg1 ml-3"
                  src="@/assets/images/icons/security.svg"
                  width="20px"
                />
              </div>
            </div>
            <div class="col-3 p-0">
              <p>Caracterización GES</p>
              <div class="d-flex align-items-center">
                <h2 class="font-weight-bold m-0">
                  {{
                    gesInfo.characterization_code == null
                      ? "Sin Asignar"
                      : gesInfo.characterization_code
                  }}
                </h2>
                <img
                  class="centerImg1 ml-3"
                  src="@/assets/images/icons/help_outline.svg"
                  width="20px"
                />
              </div>
            </div>
          </div>
        </div>
        <button v-if="!risk" class="regular text-left mt-5" @click="getHistoryGes">
          <img
            class="centerImg1 mr-3"
            src="@/assets/images/icons/eye.svg"
            width="20px"
          />Ver historial de modificaciones
        </button>
        <div v-if="!risk">
          <template v-if="getProcessingEmployees">
            <loader-version2 />
          </template>
          <template v-else>
            <b-table
                :fields="[
                    {
                      key: 'charge',
                      label: 'Cargo',
                      sortable: true,
                    },
                    {
                      key: 'name',
                      label: 'Nombre / C.C',
                      sortable: true,
                    },
                    {
                      key: 'area',
                      label: 'Área',
                      sortable: true,
                    },
                    {
                      key: 'health_condition',
                      label: 'Condición de salud',
                      sortable: true,
                    },
                    {
                      key: 'option',
                      label: '',
                    }
                ]"
                :items="getEmployeesGES.data"
                class="col-12 mt-5 table-views p-0"
            >
              <template #cell(name)="row">
                {{ row.item.name }}<br />
                <b>c.c. {{ row.item.cc }}</b>
              </template>

<!--              <template #cell(option)="row">
                    <span class="status deleteWorker" style="cursor: pointer">
                      Ver conceptos médicos
                      <img
                          :key="row.item.id"
                          class="centerImg1 mr-1"
                          src="@/assets/images/icons/eye-line.png"
                          width="20px" />
                    </span>
              </template>-->
            </b-table>
            <div
                class="col-12 cont-pagination my-5 d-flex justify-content-center"
            >
              <Pagination
                  :data="getEmployeesGES"
                  :limit="10"
                  @pagination-change-page="paginateEmployeeGES"
              ></Pagination>
            </div>
          </template>
        </div>
        <div v-if="risk" class="">
            <h2 class="mt-5">Identificación de riesgo potencial</h2>
            <div class="col-12 mt-5 p-3 shadow">
                <h3>Caracterización</h3>
                <div class="col-12 my-5 d-flex align-items-center justify-content-between">
                    <div v-if="!newCalification" class="d-flex align-items-center col-6 p-0">
                        <label class="switch">
                            <input v-model="editCheck"  type="checkbox">
                            <span class="slider round"></span>
                        </label>
                        <p class="ml-3 p-0">Habilitar edición</p>
                    </div>
                    <div v-else></div>
                    <button class="regular text-left" @click="getHistoryGes">
                    <img
                        class="centerImg1 mr-3"
                        src="@/assets/images/icons/eye.svg"
                        width="20px"
                    />Ver historial de modificaciones
                    </button>
                </div>
                <div class="col-12 d-flex flex-wrap p-0">
                    <div class="col-6">
                        <div v-for="(question,index) in gesPr.questions" :key="index">
                        <b-form-group :label="question.name" class="col-12 p-0">
                            <b-form-radio v-model="answer[index]"  :name="question.index" value="true" inline :disabled="!editCheck" @change="evaluateRisk">Si</b-form-radio>
                            <b-form-radio v-model="answer[index]"  :name="question.index" value="false" inline :disabled="!editCheck" @change="evaluateRisk">No</b-form-radio>
                            </b-form-group>
                            <hr>
                        </div>  
                    </div>
                    <div class="col-6">
                        <textarea v-model="observations" name="" id="" cols="30" rows="10" placeholder="Observaciónes" class="p-3 col-12"></textarea>
                    </div>
                    <div class="p-3 col-12 border">
                            <h4 class="col-12">Resultados por diagnóstico formulado:</h4>
                            <div class="p-3 d-flex flex-wrap numbersGES justify-content-between">
                                <div class="p-1">
                                    <span v-if="riskEvaluated !== 'Alto Riesgo'"  class="status" style="background-color:#FEFFC8">
                                            <img class="centerImg1 mr-3"  src="@/assets/images/icons/weight.svg" width="20px">{{riskEvaluated}}
                                    </span>
                                    <span v-if="riskEvaluated == 'Alto Riesgo'" class="status" style="background-color:#FEEFEF">
                                            <img class="centerImg1 mr-3"  src="@/assets/images/icons/deny-red.svg" width="20px">{{riskEvaluated}}
                                    </span> 
                                    <p class="mt-2">Caracterización GES</p>
                                </div>
                                <div v-if="newCalification">
                                    <h2 class="font-weight-bold m-0">{{ gesInfo.diseases_cases }}</h2>
                                    <p>Casos de enfermedades</p>
                                </div>
                                <div v-if="newCalification">
                                    <h2 class="font-weight-bold m-0">{{ gesInfo.ipts }}</h2>
                                    <p>IPT Requeridas por GES</p>
                                </div>
                                </div>
                        </div>
                        <button
                        v-if="editCheck"
                        @click="confirm('risk')"
                        class="btn-create new-responsive ml-3 mx-auto my-5"
                        >
                        Confirmar<span class="icon-checkmark ml-3" style="font-size:16px"> </span>
                        </button>
                </div>
            </div>
        </div>
      </div>
    </div>

    <!-- 3 MODAL CREACIÓN y EDICION GES-->

    <b-modal id="modal-create-ges" hide-footer centered>
      <div class="row">
        <div class="col-12 d-flex flex-column align-items-center modalsTables">
          <h3 class="pt-2 mb-2 font-weight-bold">{{ titleModalGes }}</h3>
          <p v-if="!editGesValue" class="mb-5">
            Asignale un tipo de GES y un nuevo nombre
          </p>
          <div class="mt-5" v-if="loading2" id="loader2"></div>
          <div v-else class="text-center">
            <b-tabs v-model="tabIndex"  content-class="mt-5 ">
              <b-tab title="Identifica el GES">
                <div class="align-items-center mb-4">
                  <ul>
                    <li v-for="error in getErrors" :key="error" style="color: red;">
                      {{ error }}
                    </li>
                  </ul>
                  <b-form-select
                      :disabled="editBasicInfo"
                      class="mt-2"
                      v-model="selectedGES"
                      :options="optionsGES"
                  />
                  <b-form-select
                      :disabled="editBasicInfo"
                      class="mt-3"
                      v-model="sve"
                      :options="optionsSVE"
                  />
                  <input
                      :disabled="editBasicInfo"
                      type="text"
                      class="col-12 my-3 input-vp2"
                      v-model="nameGES"
                      placeholder="Nombre del GES"
                  />
                  <div class="row align-content-center">
                    <div class="col-md-auto ml-auto">
                      <button
                          :disabled="getProcessing || validGes === false"
                          v-if="!editGesValue"
                          class="btn btn-primary"
                          @click="saveGes()/*$bvModal.hide('modal-create-ges')*/" >
                        Agregar GES
                      </button>
                    </div>
                    <div class="col-md-auto mr-auto">
                      <button
                          :disabled="validGes === false"
                          class="btn btn-primary"
                          @click.prevent="addEmployeeToGES() /*createEditGes()*/" >
                        Agregar empleados
                      </button>
                    </div>
                    <div class="col-md-6">
                      <button
                          v-if="editGesValue"
                          class="delete col-6"
                          @click="confirm('delete')" >
                        Borrar GES
                        <img src="@/assets/images/icons/delete_trash.svg" alt="" />
                      </button>
                    </div>
                  </div>
                </div>
              </b-tab>
              <b-tab :disabled="validGes === false" title="Agregar empleados">
                <div>
                  <ul>
                    <li v-for="(error, iError) in getErrors" :key="iError" style="color: red;">
                      {{iError}} {{ error }}
                    </li>
                  </ul>
                  <v-select
                      class="mt-3 col-12 p-0 "
                      label="name_cc_sharp_id"
                      :options="employeesBySearch"
                      v-model="employee"
                      @search="filterEmployees"
                      @input="addTempEmployee()/*actGetEmployeeInfo(employee.id)*/"
                  >
                    <template slot="no-options">
                      No se encontro ningun trabajador
                    </template>
                  </v-select>
                  <div class=" col-12 p-0 my-5 mx-auto">
                    <div v-for="(temp, tKey) in tempEmployees" :key="tKey" class="p-2 d-flex align-items-start justify-content-center border rounded" >
                      <div class="row" >
                        <div class="col-6">
                          {{ temp.name }}
                          <p>
                            {{ temp.cc }}
                          </p>
                        </div>
                        <div>
                          <button
                              class="alert alert-success addEmployee"
                              @click="addIdEmployee(temp)">
                            + Agregar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
<!--                  <div v-if="employeeInfo.data" class=" col-12 p-0 my-5 mx-auto">-->
<!--                    <div class="p-2 d-flex align-items-center justify-content-center border rounded" >-->
<!--                      <p> {{ employeeInfo.data.employee.employee }} </p>-->
<!--                      <button-->
<!--                          class=" alert alert-success addEmployee"-->
<!--                          @click="addEmployee()">-->
<!--                        + Agregar-->
<!--                      </button>-->
<!--                    </div>-->
<!--                  </div>-->
                  <b-alert v-model="alert.show" :variant="alert.color" dismissible>{{ alert.text }}</b-alert>
                </div>
                <div class="row d-none" id="table_add_employee">
                  <div class="col-12" >
                    <p>Personas relacionadas con el GES:</p>
                    <b-table
                        small
                        hover
                        :fields="fields"
                        :items="items"
                        class="col-12 mt-2 table-views p-0">
<!--                      <template #cell(Nombre)="row">-->
<!--                        {{ row.item.Nombre.name }}<br />-->
<!--                        <b>c.c. {{ row.item.Nombre.cc }}</b>-->
<!--                      </template>-->
                      <template #cell(option)="row">
                    <span
                        class="status deleteWorker"
                        :style="'background-color:#FEEFEF'"
                        @click="forgetTempEmployee(row.item)"
                    >
                      <img
                          class="centerImg1 mr-1"
                          src="@/assets/images/icons/close.svg"
                          width="20px"
                      />
                    </span>
                      </template>
                    </b-table>
<!--                    <div-->
<!--                        class="col-12 cont-pagination my-5 d-flex justify-content-center"-->
<!--                    >-->
<!--                      <Pagination-->
<!--                          :data="tableGESemployees"-->
<!--                          :limit="10"-->
<!--                          @pagination-change-page="tableEmployeesPagination"-->
<!--                      ></Pagination>-->
<!--                    </div>-->
                  </div>
                </div>
                <div class="row mt-4">
                  <div class="col-md-auto ml-auto">
                    <button
                        :disabled="getProcessing || validGes === false"
                        class="btn btn-primary" @click.prevent="saveGes()">
                      confirmar
                    </button>
                  </div>
                  <div class="col-md-auto mr-auto">
                    <button
                        class="btn btn-primary-outline"
                        @click.prevent="$bvModal.hide('modal-create-ges')">
                      Cancelar
                    </button>
                  </div>
                </div>
              </b-tab>
            </b-tabs>
          </div>
        </div>
      </div>
    </b-modal>

    <!-- 3 MODAL trabajadores  -->

    <b-modal id="modal-employees" size="lg" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center modalsTables">
         <h3 class="mb-3 font-weight-bold">Lista de trabajadores</h3> 
        <div class="mt-5" v-if="loading3" id="loader2"></div>
            <b-table
            v-else
            :items="tableGesEmployeesDetail.rows"
            class="col-12 mt-5 table-views p-0"
            >
            <template #cell(Nombre)="row">
                {{ row.item.Nombre.name }}<br />
                <b>c.c. {{ row.item.Nombre.cc }}</b>
            </template>
         </b-table>
         <button 
            class="mt-5 col-3 btn btn-success"
            @click="$bvModal.hide('modal-employees')">
          Entendido
        </button>
      </div>
    </b-modal>

    <!-- 4 MODAL Confirmación-->

    <b-modal id="modal-confirm" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center modalsTables">
        <img
          class="centerImg1"
          src="@/assets/images/icons/warning.svg"
          width="20%"
        />
        <h3 class="pt-5 font-weight-bold">
          {{confirmation.text}}
        </h3>
        <p class="pt-5">Al confirmar no podrás recuperar los cambios.</p>
        <button 
        v-if="confirmation.type == 'delete'"
        class="mt-5 col-6 btn btn-danger"
        @click="deleteGes">
          Borrar GES
        </button>
        <button 
        v-if="confirmation.type == 'risk'"
        class="mt-5 col-6 btn btn-success"
        @click="savePotencialRisk">
          Guardar
        </button>
        <button
            v-if="confirmation.type == 'delete'"
          class="regular"
          @click="
            $bvModal.hide('modal-confirm'), $bvModal.show('modal-create-ges')
          "
        >
          Cancelar
        </button>
        <button
            v-if="confirmation.type == 'risk'"
          class="regular"
          @click="
            $bvModal.hide('modal-confirm')
          "
        >
          Cancelar
        </button>
      </div>
    </b-modal>

    <!-- 3 MODAL PROCESO EXITOSO  -->

    <b-modal id="modal-success" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center modalsTables">
        <img
          class="centerImg1"
          src="@/assets/images/icons/check_circle_green.svg"
          width="20%"
        />
        <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
        <p class="pt-5">{{ messageSuccess }}</p>
        <button
          class="mt-5 mb-5 col-6 btn btn-success"
          @click="$bvModal.hide('modal-success')"
        >
          Entendido
        </button>
      </div>
    </b-modal>

    <!-- 4 MODAL PROCESO FALLIDO -->

    <b-modal v-if="error.message" id="modal-fail" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center modalsTables">
        <img
          class="centerImg1"
          src="@/assets/images/icons/close.svg"
          width="20%"
        />
        <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
        <p class="pt-5">{{ error.message }}</p>
        <button
          class="mt-5 mb-5 col-6 btn btn-danger"
          @click="$bvModal.hide('modal-fail')"
        >
          Entendido
        </button>
      </div>
    </b-modal>

    <!-- 3 MODAL HISTORIAL CAMBIOS  -->

    <b-modal
      id="modal-history-ges"
      hide-footer
      centered
      size="lg"
      class="text-center"
    >
    <div class="modalsTables">
      <h3 class="font-weight-bold mb-4">
        <img
          class="centerImg1 mr-3"
          src="@/assets/images/icons/blue-eye.svg"
          width="33px"
        />Historial de modificaciones realizadas
      </h3>
      <div v-if="loading2" class="col-12">
        <div class="mt-5" v-if="loading2" id="loader2"></div>
      </div>
      <div v-else class="col-12 d-flex flex-column align-items-center">
        <div class="col-12">
          <b-table :items="itemsHistoryGes" :fields="fieldsHistoryGes">
            <template #cell(Detalles)="row" @click="row.toggleDetails">
              <template @click="row.toggleDetails">
                <a
                  v-if="row.item.details[0]"
                  size="sm"
                  @click="row.toggleDetails"
                  class="mr-2"
                  style="cursor: pointer;"
                >
                  {{ row.detailsShowing ? "Ocultar" : "Mostar" }} Detalles
                  <img
                    class="centerImg1"
                    src="@/assets/images/icons/blue-eye.svg"
                    width="15px"
                  />
                </a>
                <p v-else>---</p>
              </template>
            </template>

            <template #row-details="row">
              <b-table
                :items="row.item.details"
                style="background-color:#f3f3f3;"
              ></b-table>
            </template>
          </b-table>
          <div
            class="col-12 cont-pagination my-5 d-flex justify-content-center"
          >
            <Pagination
              :data="gesHistory"
              :limit="10"
              @pagination-change-page="getHistoryGes"
            ></Pagination>
          </div>
        </div>
        <button
          class="mt-5 mb-5 col-4 btn btn-success"
          @click="$bvModal.hide('modal-history-ges')"
        >
          Entendido
        </button>
      </div>
    </div>
    </b-modal>
  </div>
</template>

<script>
import {mapState, mapActions, mapGetters} from "vuex";
import Pagination from "laravel-vue-pagination";
export default {
    props:{
        risk:Boolean
    },
    components: {
    Pagination,
  },
  data() {
    return {
      tabIndex: 0,
      fieldsHistoryGes: [],
      itemsHistoryGes: [],
      employee: {},
      selectedGES: null,
      titleModalGes: "Agregar nuevo GES",
      editGesValue: false,
      typeGes: "",
      nameGES: "",
      optionsGES: [
        { value: null, text: "Selecciona un tipo de Ges" },
        { value: "administrative", text: "GES Administrativo" },
        { value: "operative", text: "GES Operativo" },
      ],
      optionsSVE: [
        { value: null, text: "Selecciona SVE", disabled: true},
      ],
      sve:null,
      actionButton: "Crear",
      gesCreate: true,
      dataTable: {
        rows: [],
        fields: [],
      },
      tableGesEmployeesLocal: {
        rows: [],
      },
      tableGesEmployeesDetail: {
        rows: [],
      },
      alert: {},
      navButtonSelect: [],
      tables: true,
      gesInfo: {},
      answer:[],
      editCheck:false,
      editBasicInfo:false,
      riskEvaluated:'',
      observations:'',
      newCalification:false,
      confirmation:{},
      messageModal: '',
      tempEmployees: [],
      tempIdEmployees: [],
      fields: [
        {
          key: 'cargo',
          label: 'Cargo',
          sortable: true,
        },
        {
          key: 'nombre',
          label: 'Nombre / C.C',
          sortable: true,
        },
        {
          key: 'area',
          label: 'Área',
          sortable: true,
        },
        {
          key: 'option',
          label: '',
        }
      ],
      items: [],
      uniqueUserTable:[]
    };
  },
  computed: {
    ...mapState("modSVE", [
      "loading",
      "loading2",
      "loading3",
      "error",
      "message",
      "newGES",
      "tableGES",
      "tableGESemployees",
      "gesHistory",
      "ges",
      "gesPr",
      "sveList"
    ]),
    /**
     * Validacion para crear un nuevo GES
     */
    validGes () {
      return !!(this.selectedGES && this.sve && this.nameGES)
    },
    /**
     * Mensage que se muestra en la modal de succes
     */
    messageSuccess() {
      return this.message.message ?? this.messageModal
    },
    ...mapState("modOhAnalyst", ["employeeInfo", "employeesBySearch"]),
    ...mapGetters('htGes', [
        'getProcessing',
        'getErrors',
        'getIsSuccess',
        'getEmployeesGES',
        'getProcessingEmployees'
    ]),
  },
  beforeMount() {
    this.navButtonSelect[0] = "navButtonSelect";
    this.typeGes = "administrative";
    let data = {
      type: this.typeGes,
    };
    this.loadRows(data);
    this.listSVE()
  },
  methods: {
    ...mapActions("modSVE", [
      "actSaveGES",
      "actGetGESTable",
      "actGetGESTableEmployees",
      "actSaveEmployeeGES",
      "actDeleteEmployeeGES",
      "actGetGES",
      "actEditGES",
      "actDeleteGES",
      "actGetHistoryGES",
      "actGetGesPotencialRisk",
      "actSaveGesPotencialRisk",
      "actGetSVElist"
    ]),
    ...mapActions("modOhAnalyst", [
      "actGetEmployeeInfo",
      "actGetEmployeesBySearch",
    ]),
    ...mapActions('htGes', [
        'store',
        'indexEmployee'
    ]),
    /**
     * Nuevo Ges
     */
    async saveGes() {
      if (this.validGes) {
        await this.store({ name: this.nameGES, code_type_ges: this.selectedGES, sve_id: this.sve, employees:this.tempIdEmployees })
        if (this.getIsSuccess) {
          this.$bvModal.hide('modal-create-ges')
          this.messageModal = `Se ha agregado correctamente ${this.nameGES} GES`
          this.$bvModal.show('modal-success')
          this.tempEmployees = []
          this.tempIdEmployees = []
          this.uniqueUserTable = []
          this.items = []
        }
        return
      }
      alert('¡Lo sentimos!, debes validar tu información')
    },

    /**
     * Tab de empleados para el GES
     */
    addEmployeeToGES() {
      this.tabIndex = 1
    },

    /**
     * Agregar empleados temporales
     */
    addTempEmployee() {
      this.tempEmployees.push(this.employee)
    },

    /**
     * Agrega los id temporales de los usuarios
     */
    addIdEmployee (employee) {
      this.tempEmployees = []
      this.tempIdEmployees.push(employee.id)
      this.tempIdEmployees = this.filterUnique(this.tempIdEmployees)
      this.uniqueUserTable.push(employee)
      this.uniqueUserTable = this.filterUnique(this.uniqueUserTable)
      this.items = []
      this.uniqueUserTable.forEach(element =>
          this.items.push({ cargo: element.position_name, nombre: element.name, area: element.area_name })
      )
      let element = document.getElementById('table_add_employee')
      element.classList.remove('d-none')
    },

    /**
     * Elimina el empleado del GES
     * @param employee
     */
    forgetTempEmployee(employee) {
      this.tempIdEmployees = this.tempIdEmployees.filter((item) => item !== employee.cargo)
      this.uniqueUserTable = this.uniqueUserTable.filter((item) => item.id !== employee.cargo)
      this.items = []
      this.uniqueUserTable.forEach(element =>
          this.items.push({ cargo: element.position_name, nombre: element.name, area: element.area_name })
      )
    },

    /**
     * filtra los modelos a unico
     * @param model
     * @returns {*}
     */
    filterUnique(model) {
      return model.filter(function (value, index, self) {
        return self.indexOf(value) === index;
      })
    },

    /**
     * Paginacion de los empleados al GES
     */
    paginateEmployeeGES (page = 1) {
      this.indexEmployee({ id:this.ges.id, values: { page } })
    },

    createNewGES(){
      this.actionButton = "Nuevo";
      this.titleModalGes = "Nuevo Ges";
      this.nameGES = "";
      this.selectedGES = null;
      this.gesCreate = true;
      // this.tableEmployees(this.ges.id);
      this.editGesValue = false;
      this.tables = true;
      this.$root.$emit("bv::show::modal", "modal-create-ges");
    },

    backTables() {
      let data = {
      type: this.typeGes,
      }
      this.loadRows(data);
      this.tables = true;
    },
    confirm(x){
        if (x == 'delete') {
            this.confirmation = {
                type: x,
                text: '¿Estás seguro de eliminar a Nombre GES?'
            }
            this.$root.$emit("bv::hide::modal", "modal-create-ges");
            this.$root.$emit("bv::show::modal", "modal-confirm");
            return
        }else{
            this.confirmation = {
                type: x,
                text: `¿Estás seguro de guardar los cambios para Riesgo potencial en el GES ${this.gesInfo.name}?`
            }
            this.$root.$emit("bv::show::modal", "modal-confirm");
            return
        }
    },
    getGes(x) {
    if(!this.risk){
        this.actGetGES(x).then(() => {
        this.gesInfo = this.ges
          this.indexEmployee({ id:this.gesInfo.id })
        // this.getEmployeesTable(this.gesInfo.id)
      });
    }else{
        this.actGetGesPotencialRisk(x).then(() => {
            this.gesInfo = this.gesPr.ges
            if (this.gesInfo.characterization_code == null) {
                this.newCalification = true
                 this.editCheck = true
            } else {
                this.newCalification = false
                this.editCheck = false

            }
            for (let i = 0; i < this.gesPr.questions.length; i++) {
                this.answer[i] = (this.gesPr.questions[i].response == 1? 'true':'false')
            }
            this.evaluateRisk()
        })
    }
    },
    getEmployeesTable(x){
        let data = {
          id:x
        }
        this.actGetGESTableEmployees(data).then(() => {
          this.buildTableEmployeesDetail()
        });
    },
    tableEmployeesDetailPagination(page=1){
        let data = {
          id:this.ges.id,
          page:page
        }
        this.actGetGESTableEmployees(data).then(() => {
          this.buildTableEmployeesDetail()
        });
    },
    buildTableEmployeesDetail(){
      this.tableGesEmployeesDetail.rows = [];

      this.tableGESemployees.data.forEach((x) => {
        let name = {
          name: x.name,
          cc: x.cc,
        };
        this.tableGesEmployeesDetail.rows.push({
          Cargo: x.charge,
          Nombre: name,
          Area: x.area,
          "Condición de salud": x.health_condition,
        });
      });
    },
    listSVE(){
      this.actGetSVElist().then(() => {
        this.sveList.map(x => {
          this.optionsSVE.push({
            value:x.id,
            text:x.name
          })
        })
      })
    },
    onRowSelected(items) {
      this.tables = false;
      this.getGes(items[0].type.id);
    },
    editGes() {
      this.actionButton = "Editar";
      this.editGesValue = true
      this.titleModalGes = "Editar Ges";
      this.editBasicInfo = false
      this.nameGES = this.ges.name;
      this.selectedGES = this.ges.code_type_ges;
      this.gesCreate = false;
      this.tableEmployees(this.ges.id);
      this.$root.$emit("bv::show::modal", "modal-create-ges");
    },
    deleteGes() {
      this.actDeleteGES(this.ges.id).then(() => {
        if (this.error.message) {
          this.$root.$emit("bv::hide::modal", "modal-confirm");
          this.$root.$emit("bv::show::modal", "modal-fail");
        } else {
          this.$root.$emit("bv::hide::modal", "modal-confirm");
          this.$root.$emit("bv::show::modal", "modal-success");
          this.backTables();
        }
      });
    },
    createEditGes() {
      let data = {
        name: this.nameGES,
        code_type_ges: this.selectedGES,
        id: this.ges.id ? this.ges.id : "",
        sve_id:this.sve
      };
      if (!this.editGesValue) {
        this.actSaveGES(data).then(() => {
          this.editBasicInfo = true
          this.gesCreate = false;
          this.tabIndex = 1;
          this.tableEmployees(this.newGES.id);
          let data = {
            type: this.typeGes,
          };
          this.loadRows(data);
        });
      } else {
        this.actEditGES(data).then(() => {
          this.getGes(data.id);
        });
      }
    },
    async savePotencialRisk(){
            let questionsBack = await this.setDataPotencialRisk()
            let data = {
            ges:{
                id:this.gesInfo.id,
                characterization_code: this.riskEvaluated,
                observations: this.observations
            },
            questions:questionsBack
            }
            this.actSaveGesPotencialRisk(data).then(() => {
                if (this.error.message) {
                this.$root.$emit("bv::hide::modal", "modal-confirm");
                this.$root.$emit("bv::show::modal", "modal-fail");
                } else {
                this.$root.$emit("bv::hide::modal", "modal-confirm");
                this.$root.$emit("bv::show::modal", "modal-success");
                this.getGes(this.gesInfo.id)
                }
            })
    },
    async setDataPotencialRisk()  {
        const questionsBack = []
        for (let i = 0; i < this.answer.length; i++) {
            questionsBack.push({
                response:(this.answer[i] == 'true'?true:false),
                id:this.gesPr.questions[i].id
            })
        }
        return questionsBack
    },
    getHistoryGes() {
      this.itemsHistoryGes = [];
      this.$root.$emit("bv::show::modal", "modal-history-ges");
      let id = (this.risk? this.gesInfo.id:this.ges.id)
      this.actGetHistoryGES(id).then(() => {
        (this.fieldsHistoryGes = ["Id", "Tipo", "Fecha", "Detalles"]),
          (this.itemsHistoryGes = []);
        this.gesHistory.data.forEach((x) => {
          this.itemsHistoryGes.push({
            Id: x.id,
            Tipo: x.modification_type == "new" ? "Nuevo" : "Edición",
            Fecha: x.date,
            details: x.ht_absenteeism_history,
          });
        });
      });
    },
    loadRowsPag(page = 1) {
      let data = {
        type: this.typeGes,
        page: page,
      };
      this.loadRows(data);
    },
    tableEmployees(id) {
      let data = {
        id:id
      }
      this.actGetGESTableEmployees(data).then(() => {
        this.buildTableEmployees()
      });
    },
    tableEmployeesPagination(page = 1) {
      let data = {
        id:this.ges.id,
        page:page
      }
      this.actGetGESTableEmployees(data).then(() => {
        this.buildTableEmployees()
      });
    },
    buildTableEmployees(){
      this.tableGesEmployeesLocal.rows = [];

      this.tableGESemployees.data.forEach((x) => {
        let name = {
          name: x.name,
          cc: x.cc,
        };
        this.tableGesEmployeesLocal.rows.push({
          Cargo: x.charge,
          Nombre: name,
          Area: x.area,
          delete: x.id,
        });
      });
    },
    filterEmployees(search, loading) {
      loading(true);
      let data = {
        search: search,
      };
      this.actGetEmployeesBySearch(data).then(() => loading(false));
    },
    deleteEmployee(x) {
      let id = this.editGesValue ? this.ges.id : this.newGES.id;
      this.actDeleteEmployeeGES(x).then(() => {
        this.tableEmployees(id);
        this.getGes(this.gesInfo.id)
        // if(this.talb)
        // let data = {
        //     type: this.typeGes,
        //   };
        // this.loadRows(data);
      });
    },
    changeTable(x) {
      if (x == "adm") {
        this.navButtonSelect[0] = "navButtonSelect";
        this.navButtonSelect[1] = "";
        this.typeGes = "administrative";
        let data = {
          type: this.typeGes,
        };
        this.loadRows(data);
      } else {
        this.navButtonSelect[1] = "navButtonSelect";
        this.navButtonSelect[0] = "";
        this.typeGes = "operative";
        let data = {
          type: this.typeGes,
        };
        this.loadRows(data);
      }
    },
    loadRows(data) {
      this.actGetGESTable(data).then(() => {
        this.dataTable.fields = [
          {
            key: "name",
            label: "Nombre GES",
          },
          {
            key: "people",
            label: "Total de Personas",
          },
          {
            key:"sve",
            label:"SVE"
          }
        ]

        if(this.risk){
            this.dataTable.fields.push({
                key: "diseases",
                label: "N° enfermedades laborales",
            },{
            key: "type",
            label: "Caracterización del GES",
            }
            )
        }else{
            this.dataTable.fields.push({
            key: "type",
            label: "Caracterización del GES",
            })
        }
          this.dataTable.rows = []

        this.tableGES.data.forEach((x) => {
          let status = {};
          switch (x.characterization_code) {
            case null:
              status = {
                color: "#F5F5F5",
                icon: "close_gray.svg",
                text: "Pendiente",
                id: x.id,
              };
            break;
            case 'Alto Riesgo':
              status = {
                color: "#FEEFEF",
                icon: "warning_red.svg",
                text: x.characterization_code,
                id: x.id,
              };
            break;
            case 'Por Definir en IPT':
              status = {
                color: "#FEFFC8",
                icon: "warning_red.svg",
                text: x.characterization_code,
                id: x.id,
              };
            break;

            default:
              break;
          }
          this.dataTable.rows.push({
            name: x.name,
            people: x.total_employees,
            diseases:x.total_diseases,
            type: status,
            sve:x.sve
          });
        });
      });
    },

    addEmployee() {
      // let id = this.editGesValue ? this.ges.id : this.newGES.id;
      // let data = {
      //   ht_ges_id: id,
      //   core_employee_id: this.employeeInfo.data.employee.id,
      // };
      // let element = document.getElementById("table_add_employee");
      // element.classList.remove("d-none");
      //
      // console.log(data )

      // this.actSaveEmployeeGES(data).then(() => {
      //   this.tableEmployees(id);
      //   this.getGes(this.gesInfo.id)
      //   if (this.error.message) {
      //     this.alert = {
      //       text: this.error.message,
      //       color: "danger",
      //       show:true
      //     };
      //   } else {
      //     this.alert = {
      //       text: this.message.message,
      //       color: "success",
      //       show:true
      //     };
      //   }
      // });
    },
    evaluateRisk(){
        let answersTRUE = 0
        setTimeout(() => {
            this.answer.forEach(x=> {
                if(x == 'true'){
                    answersTRUE++
                }
            })
            if(answersTRUE > 4){
                this.riskEvaluated = 'Alto Riesgo'
                return
            }else if (answersTRUE >= 2){
                if(this.gesInfo.total_diseases >= 2){
                    this.riskEvaluated = 'Alto Riesgo'
                    return
                }else{
                    this.riskEvaluated = 'Por Definir en IPT'
                }
            }else{
                this.riskEvaluated = 'Por Definir en IPT'
            }
        }, 100)
    }
  },
};
</script>

<style lang="scss">
#tablesSve6Risk {
    .regular{
        border: none !important;
    }
  .regular {
    background-color: white;
    color: #269887;
  }
  .back {
    color: #269887;
    background-color: white;
    border: none;
  }
  .infoGES {
    background: #edf9f0;
    border-radius: 10px;
  }
  .numbersGES {
    p {
      font-size: 12px;
    }
  }
  .navButtons {
    color: black;
    padding: 5px 15px;
    background-color: white;
    border: none;
  }
  .navButtonSelect {
    background: rgba(38, 152, 135, 0.06);
    border-radius: 4px;
    border: 0;
    border-bottom: solid 3px;
    border-color: #269887;
  }
  .filter {
    border: solid rgb(207, 207, 207) 1px;
    border-radius: 10px;
    background-image: url("../../assets/images/icons/vector-seacrh-filter.svg");
    background-repeat: no-repeat;
    background-position: right bottom;
    background-size: 15%;
    h3 {
      font-weight: 600;
      color: #1c6776;
    }
  }
  .textButtonColapse {
    border: none;
    padding: 4px 10px;
    font-size: 11px;
    height: 25px;
    border-radius: 10px;
    margin: 5px 0;
  }
  .buttonColapse {
    background: rgba(38, 152, 135, 0.14);
    border: 2px solid #269887;
    color: #269887;
    font-size: 14px;
    border-radius: 100px;
  }
  .btn-create {
    padding: 12px;
    border-radius: 20px;
    background-color: #269887;
    border: none;
    color: white;
    display: flex;
    align-items: center;
    transition: 0.5s;

    span {
      font-size: 30px;
      line-height: 0;
      margin: 0 5px;
      font-weight: 500;
    }
  }
  .buttons-tables {
    margin-bottom: -30px;
  }
  .status {
    padding: 5px 10px;
    border-radius: 20px;
    font-size: 14px;
  }
  .table-views {
    border-radius: 8px;
    padding: 0;
    thead {
      background-color: #eef2fa;
      border-radius: 10px;
      border: none;
      th {
        font-size: 14px;
        border: none;
      }
    }
    tr td{
        background-color: white;
        margin: 0;
      }
    .theading {
      padding: 15px 15px;
    }
  }
  .switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
}

.switch input { 
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  -webkit-transition: .4s;
  transition: .4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 26px;
  width: 26px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  -webkit-transition: .4s;
  transition: .4s;
}

input:checked + .slider {
  background-color: #269887;
}

input:focus + .slider {
  box-shadow: 0 0 1px #269887;
}

input:checked + .slider:before {
  -webkit-transform: translateX(26px);
  -ms-transform: translateX(26px);
  transform: translateX(26px);
}

/* Rounded sliders */
.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}
}
.modal-content .modalsTables {
  .vs__dropdown-toggle{
            font-size: 15px;
            height: 50px;
            border-radius: 10px;
            input{
                margin-top:0px
            }
        }
   #loader2 {
            margin: 20px auto;
            z-index: 1;
            width: 100px;
            height: 100px;
            border: 15px solid #f3f3f3;
            border-radius: 50%;
            border-top: 15px solid #8f8f8f;
            -webkit-animation: spin 2s linear infinite;
            animation: spin 2s linear infinite;
        }
  .nav{
    display: inline-flex;
  }
  .nav.nav-tabs{
    border: 1px solid #C9CAFF !important;
    border-radius: 100px;
    padding: 2px;
  }
  .nav-link.active{
    border: 0 !important;
    background-color: #5D5FEF;
    border-radius: 100px;
    color: #FFFFFF !important;
  }
  .nav-tabs {
    a {
      color: black;
      padding: 5px 15px;
    }
  }
  select.custom-select {
    padding: 10px 10px;
    font-size: 15px;
    height: 50px;
    border-radius: 10px;
  }
  .input-vp2,
  button {
    padding: 10px 10px;
    font-size: 15px;
    height: 50px;
    border-radius: 10px;
    border: solid 1px gray;
  }
  .input-vp2 {
    padding: 10px 10px;
    font-size: 15px;
    height: 50px;
    border-radius: 10px;
    border: solid 1px gray;
  }
  .alert-dismissible .close{
    height: auto;
    padding: 5px;
    border: 0;
  }
  .addEmployee {
    border-radius: 10px;
    border: none;
    font-size: 14px !important;
    transition: 0.2s;
    height: auto;
    padding: 8px 10px;
    margin-left: 10px;
  }
  .addEmployee:hover {
    box-shadow: rgba(0, 0, 0, 0.185) 1px 1px 3px;
  }
  .vs__clear {
    padding: 5px;
    border: none;
    height: auto;
  }
  button.btn-primary{
    background-color: #5D5FEF;
    border-color: #5D5FEF;
    padding: 5px 10px;
    height: auto;
    border-radius: 8px;
  }
  button.btn-primary-outline{
    background-color: #FFFFFF;
    border-color: #5D5FEF;
    padding: 5px 10px;
    height: auto;
    border-radius: 8px;
  }
  .table-views {
    border-radius: 8px;
    padding: 0;
    thead {
      background-color: #eef2fa;
      border-radius: 10px;
      border: none;
      th {
        font-size: 14px;
        border: none;
      }
    }
    .theading {
      padding: 15px 15px;
    }
    td {
      font-size: 12px;
    }
    .deleteWorker {
      cursor: pointer;
    }
    .deleteWorker:hover {
      box-shadow: rgba(0, 0, 0, 0.185) 1px 1px 3px;
    }
  }
  .delete {
    padding: 5px;
    background-color: white;
    border: 1px solid white;
    color: #da1414;
    font-size: 13px;
    border-radius: 15px;
  }
  .delete:hover {
    background-color: white;
    border: 1px solid #da1414;
    color: #da1414;
    transition: 0.5;
  }
  .disabled-table{
    display: none;
  }
}
</style>
