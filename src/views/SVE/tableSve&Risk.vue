<template>
    <div id="tablesSve6Risk" class="mt-5 col-xs-12">
    
    
    
    
    
        <!-- TABLAS DE GES -->
    
    
    
        <div v-if="tables">
    
    
    
            <div class="mb-5">
    
                <!-- <button
    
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
    
            </button> -->
    
            </div>
    
            <div class="content-toggle">
    
    
    
                <div class="w-100 align-items-center d-flex">
    
                    <button class="mt-0 mr-3 p-0 d-flex align-items-center back" @click="changeTable('opt')" :class="{ ges_active: activeBtn === 'opt', ges_inactive: activeBtn === 'adm' }">
    
                <p class="mb-0 d-none d-lg-block label-bold ">GES operativos</p>
    
              </button>
    
                    <button class="ml- 2 mt-0 p-0 d-flex align-items-center back" @click="changeTable('adm')" :class="{ ges_active: activeBtn === 'adm', ges_inactive: activeBtn === 'opt' }">
    
                <p class="mb-0 d-none d-lg-block label-bold ">GES administrativos</p>
    
              </button>
    
    
    
                </div>
    
                <div class="d-flex w-100 justify-content-end float-right">
    
    
    
                    <button v-if="!risk" @click="createNewGES()" class="button-primary">
    
                <span>Agregar nuevo GES <img class=" pl-1 mb-1" src="@/assets/images/icons/add.svg"></span>
    
              </button>
    
                    <button class="button-secundary" style="margin-left: auto;margin-left: 20px; position: realtive;width: 121px;height: 40px; border-radius: 100px;" v-b-toggle.filtroTablesSve variant="light">
    
                <span class="when-opened">
    
                  Filtros
    
                  <img class=" pl-0" src="@/assets/images/icons/filter.svg">
    
                </span>
    
                <span class="when-closed">
    
                  Filtros
    
                  <img class=" pl-0" src="@/assets/images/icons/filter.svg">
    
                </span>
    
              </button>
    
                </div>
    
            </div>
    
    
    
            <!--Filtros-->
    
            <div class="row">
    
                <div class="col-md-12">
    
                    <b-collapse id="filtroTablesSve" class="filtros" accordion="my-accordion" role="tabpanel" align="left">
    
                        <b-card-body class=" mb-3 tab-filtros2">
    
                            <div class="row" style="flex-wrap:inherit;margin-right: 0px;">
    
                                <div class="col-md-4 pl-8" style="margin-left: 16px">
    
                                    <span class="cta ml-8" style="color: #5d5fef">Caracterización del GES </span>
    
                                    <div class="linea"></div>
    
    
    
                                    <!-- <b-form-select id="SelectChangeC" class=" pl-4 mt-4 mb-4 w-100 input-vp2" v-model="selected_C"
    
                        :options="options_C"  @change="change_C($event)"></b-form-select> -->
    
    
    
                                    <div class="baseline_box mb-2" tabindex="0" id="baseline_box_C">
    
                                        <b-form-select id="SelectChangeC" class="ml-1 mt-2 mb-1 SelectCategoria" v-model="selected_C" :options="options_C" @change="change_C($event)" />
    
                                        <label class="label-helper" for="SelectChangeC">Caracterización del GES</label>
    
                                    </div>
    
                                    <span class="cta" style="color: #5d5fef">Tipo del SVE</span>
    
                                    <div class="linea"></div>
    
                                    <div class="baseline_box mb-2" tabindex="0" id="baseline_box_T">
    
                                        <b-form-select id="SelectChangeT" class="ml-1 mt-2 mb-1 SelectCategoria" v-model="sve" :options="optionsSVE_F" @change="change_T($event)" />
    
                                        <label class="label-helper" for="SelectChangeT">Tipo del GES</label>
    
                                    </div>
    
    
    
                                    <!--                   
    
                      <b-form-select class="input-vp2 pl-4 mt-4 mb- w-100" v-model="sve" :options="optionsSVE_F"
    
                          @change="change_T($event)">
    
                        </b-form-select> -->
    
                                    <!-- <div class="m-3">
    
                          <input v-model="status" type="checkbox" @change="getFilterDp_status($event)" id="checkbox-1"
    
                            name="checkbox-1" value="1">
    
                          <label for="checkbox-1">
    
                            <img class="leftImg1 mr-3" src="@/assets/images/icons/pendiente.svg">
    
                          </label>
    
                        </div>
    
                        <div class="m-3">
    
                          <input v-model="status" type="checkbox" @change="getFilterDp_status($event)" id="checkbox-2"
    
                            name="checkbox-2" value="2">
    
                          <label for="checkbox-2">
    
                            <img class="leftImg1 mr-3" src="@/assets/images/icons/cerrado.svg">
    
                          </label>
    
                        </div>
    
                        <div class="m-3">
    
                          <input v-model="status" type="checkbox" @change="getFilterDp_status($event)" id="checkbox-3"
    
                            name="checkbox-3" value="3">
    
                          <label for="checkbox-3">
    
                            <img class="leftImg1 mr-3" src="@/assets/images/icons/rechazado.svg">
    
                          </label>
    
                        </div> -->
    
    
    
                                </div>
    
                                <div class="col-md-4 ml-0">
    
    
    
                                    <span class="cta ml-8" style="color: #5d5fef">Buscar por nombre o tipo GES </span>
    
                                    <div class="linea"></div>
    
                                    <div class="buscar-ges mt-4 mb-4">
    
                                        <div class="input-group-prepend">
    
                                            <span class="icon icon-search1"></span>
    
                                        </div>
    
                                        <input type="search" id="filter_ges" placeholder="Buscar" aria-label="Buscar" autocomplete="off" class="form-control body_regular" v-model="filter" style="border: 0px" @keydown="startTipyng()" @keyup="finishTipyng()" />
    
    
    
                                    </div>
    
                                    <div style="display: flex;  width: 100%;  justify-content: end;">
    
                                        <b-button pill class="text-center button-danger pl-4 ml-0" size="lg" variant="outline-danger" style=" border: none;width: 169px;" @click="limpiar()">
    
                                            Quitar todos los filtros
    
                                        </b-button>
    
                                    </div>
    
    
    
                                </div>
    
                                <div class="col-4">
    
    
    
                                </div>
    
    
    
                            </div>
    
                        </b-card-body>
    
                    </b-collapse>
    
                </div>
    
            </div>
    
    
    
    
    
            <div>
    
                <b-table :items="dataTable.rows" :fields="dataTable.fields" :busy="loading" select-mode="single" selectable hover class="col-12 mt-2 table-views">
    
                    <template #cell(type)="row">
    
                <span class="status"
    
                  :style="'color:' + row.item.type.textcolor + ';padding: 10px;border-radius: 8px;border: 1px solid ' + row.item.type.color">
    
                  <img v-if="row.item.type.icon" class="centerImg1 mr-1"
    
                    :src="require('@/assets/images/icons/' + row.item.type.icon)" width="20px" />
    
                  {{ row.item.type.text }}
    
                </span>
</template>
          <!-- VerRegistro -->
<template #cell(view)="row">
    <span style="cursor: pointer;" class="p-1 ">
    
                  <img class="centerImg1 mr-1 resaltar" :src="require('@/assets/images/icons/eye-line.svg')"
    
                    @click="getGes_Ant(row.item.type.id)" />
    
                </span>
    
    
    
    <span style="cursor: pointer;" class="p-1 ">
    
                  <img class="centerImg1 mr-1 resaltar icondelete"
    
                    :src="require('@/assets/images/icons/delete-bin-2-line.svg')"
    
                    @click.prevent="icon_Delete(row.item.type.id, row.item.name)" />
    
                </span>
</template>
<template #cell(view3)>
    <span style="cursor: pointer;">
    
                  <img class="centerImg1 mr-1" :src="require('@/assets/images/icons/ht_icon_eye.svg')"
    
                    @click="onRowSelected(row - selected)" />
    
                </span>
</template>
<template #table-busy>
    <div class="text-center my-2 mb-3">
    
        <overlay-button></overlay-button>
    
    
    
    </div>
</template>
        </b-table>

        <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
          <Pagination :data="tableGES" :limit="15" @pagination-change-page="loadRowsPag"></Pagination>
        </div>
      </div>
    </div>

    <!-- GES INDIVIDUAL -->

    <div v-if="!tables">
      <div style="display: flex;position:absolute; top: -100px; left: -10px;">
        <label class="mr-2 breadcrumb-link"><button class="mt-0 p-0 pb-1 d-flex align-items-center breadcrumb-link back"
            @click="backTables">Todos los Ges</button></label>
        <label class="breadcrumb-nolink">
          > {{ gesInfo.name }}</label>
      </div>
      <!-- <button
        class="mt-4 p-2 d-flex align-items-center back"
        @click="backTables"
      >
        <span class="icon-arrow-left2 mr-4"></span>
        <p class="mb-0 d-none d-lg-block">Volver a la lista de GES</p>
      </button> -->

      <div>
        <b-overlay :show="loading" rounded="sm">
<template #overlay>
    <OverlayButton clase="overlay-md">
    
    </OverlayButton>
</template>
          <div class="infoGES p-4 mb-4">
            <div class="d-flex ">
              <div>
                <label class="body_bold " style="color: #607D8B;">
                  GES <span v-if="gesInfo.type == 'administrative'">Administrativo</span>
                  <span v-else>Operativo</span>
                </label><label class="body_bold ml-2 mr-2" style="color: #5D5FEF;"> / </label>
                <label class="body_bold ">{{ gesInfo.name }}</label>
              </div>
              <div  style="position:absolute;width:90%;">
                
                <button v-if="!risk" @click="editGes()" class="button-secundary "
                  style="width: 126px;height: 32px;margin-left:auto;margin-right:auto;">
                  <b-overlay :show="getProcessingEmployees" rounded="sm">
<template #overlay>
    <OverlayButton clase="overlay-md">
    
    </OverlayButton>
</template>
            <span style="width:80%">Editar Ges</span>
                  <span class="icon-pencil ml-2" style="width:10%;"> </span>
                </b-overlay>
                </button>
              
              </div>
              <br>
              <button v-if="risk" @click="$bvModal.show('modal-employees'), getEmployeesTable(gesInfo.id)"
                class="btn-create new-responsive ml-3">
                Ver trabajadores
                <img class="centerImg1 ml-3" src="@/assets/images/icons/people-white.svg" width="20px" />
              </button>
            </div>
            <div class="linea"></div>
            <div class="d-flex flex-nowrap numbersGES col-12 p-0 mt-4">
              <div class="col-ms-3 ml-2 p-2 card-color">
                <img class="centerImg1 ml-2 mt-2" src="@/assets/images/icons/people.svg" />

                <div class=" align-items-center mt-1">
                  <div class="row">
                    <div class="col"> <span class="table-value" style="font-size: 1.4rem;">Total personas</span></div>
                  </div>
                  <div class="row">
                    <div class="col">
                      <h3 class="font-weight-bold m-0">{{ gesInfo.total_employees }}</h3>
                    </div>
                  </div>
                </div>
              </div>
              <div v-if="!newCalification" class="col-ms-3 ml-3 p-2 card-color gray">
                <img class="centerImg1 ml-2 mt-2" src="@/assets/images/icons/stethoscope.svg" />
                <div class=" align-items-center mt-1">
                  <div class="row">
                    <div class="col"> <span class="table-value " style="font-size: 1.4rem;">Casos enfermedades</span></div>
                  </div>
                  <div class="row">
                    <div class="col">
                      <h3 class="font-weight-bold m-0">{{ gesInfo.total_diseases }}</h3>
                    </div>
                  </div>


                </div>
              </div>
              <div v-if="!newCalification" class="col-ms-3 ml-3 p-2 card-color orange">
                <img class="centerImg1 ml-2 mt-2" src="@/assets/images/icons/security.svg" />
                <div class=" align-items-center mt-1">
                  <div class="row">
                    <div class="col "> <span class="table-value " style="font-size: 1.4rem;">IPT Requeridas por GES</span></div>
                  </div>
                  <div class="row">
                    <div class="col">
                      <h3 class="font-weight-bold m-0">{{ gesInfo.ipts }}</h3>
                    </div>
                  </div>

                </div>

              </div>
              <div class="col-ms-3 ml-2 p-2 card-color red">
                <img class="centerImg1 ml-2 mt-2" src="@/assets/images/icons/help_outline.svg" />
                <div class=" align-items-center mt-1">
                  <div class="row">
                    <div class="col"> <span class="table-value " style="font-size: 1.4rem;">Caracterización GES</span></div>
                  </div>
                  <div class="row">
                    <div class="col">
                      <h3 class="font-weight-bold m-0">{{
                          gesInfo.characterization_code == null
                            ? "Sin Asignar"
                            : gesInfo.characterization_code
                      }}</h3>
                    </div>
                  </div>

                </div>


              </div>
            </div>
          </div>
        </b-overlay>

        <b-tabs content-class="mt-4">
          <b-tab title="Información de personas" v-model="tabsGesEmployees">
            <div v-if="!risk">
              <!--<template v-if="getProcessingEmployees">
    <loader-version2 />
</template>-->
              <!--<template v-else>
     -->
    
    <template>
    
                    <b-table :fields="[
    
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
    
                    ]" :busy="getProcessingEmployees" :items="getEmployeesGES.data" class="col-12 mt-5 table-views p-0">
    
                      <template #cell(name)="row">
    
                        {{ row.item.name }}<br />
    
                        <b>c.c. {{ row.item.cc }}</b>
</template>
<template #table-busy>
    <div class="text-center my-2 mb-3">
    
        <OverlayButton clase="overlay-md"></OverlayButton>
    
    </div>
</template>

                  <!--<template #cell(option)="row">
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
                <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
                  <Pagination :data="getEmployeesGES" :limit="10" @pagination-change-page="paginateEmployeeGES">
                  </Pagination>
                </div>
              </template>
            </div>
          </b-tab>

          <b-tab title="Historial de modificaciones" @click="getHistoryGes()" class="regular text-left">
            <!-- Se comenta funcion de data-->

            <div id="modal-history-ges">
              <b-table :items="itemsHistoryGes" :fields="fieldsHistoryGes" :busy="loadinghis"
                class="col-12 mt-5 table-views p-0">
<template #cell(Detalles)="row" @click="row.toggleDetails">
    <template @click="row.toggleDetails">
    
                        <a v-if="row.item.details[0]" size="sm" @click="row.toggleDetails" class="mr-2"
    
                          style="cursor: pointer;color:#5D5FEF; vertical-align: middle;">
    
                          <img v-if="row.detailsShowing" class="centerImg1"
    
                            src="@/assets/images/icons/arrow-drop-up-line.svg" width="20px" />
    
                          <img v-else class="centerImg1 resaltar" src="@/assets/images/icons/eye-line.svg" width="20px" />
    
                          {{ row.detailsShowing ? "Ocultar" : "Ver" }} Detalles
    
                        </a>
    
                        <p v-else>---</p>
</template>
                </template>
<template #table-busy>
    <div class="text-center my-2 mb-3">
    
        <OverlayButton clase="overlay-md"></OverlayButton>
    
    </div>
</template>
<template #row-details="row">
    <b-table :items="row.item.details" style="background-color:#f3f3f3;">
    
    </b-table>
</template>
              </b-table>
              <div class="col-12 cont-pagination my-5 d-flex justify-content-center">
                <Pagination :data="gesHistory" @pagination-change-page="getHistoryGes"></Pagination>
              </div>
            </div>
          </b-tab>

        </b-tabs>
        <div v-if="risk" class="">
          <h2 class="mt-5">Identificación de riesgo potencial</h2>
          <div class="col-12 mt-5 p-3 shadow">
            <h3>Caracterización</h3>
            <div class="col-12 my-5 d-flex align-items-center justify-content-between">
              <div v-if="!newCalification" class="d-flex align-items-center col-6 p-0">
                <label class="switch">
                  <input v-model="editCheck" type="checkbox">
                  <span class="slider round"></span>
                </label>
                <p class="ml-3 p-0">Habilitar edición</p>
              </div>
              <div v-else></div>
              <button class="regular text-left" @click="getHistoryGes()">
                <img class="centerImg1 mr-3" src="@/assets/images/icons/eye.svg" width="20px" />Ver historial de
                modificaciones
              </button>
            </div>
            <div class="col-12 d-flex flex-wrap p-0">
              <div class="col-6">
                <div v-for="(question, index) in gesPr.questions" :key="index">
                  <b-form-group :label="question.name" class="col-12 p-0">
                    <b-form-radio v-model="answer[index]" :name="question.index" value="true" inline
                      :disabled="!editCheck" @change="evaluateRisk">Si</b-form-radio>
                    <b-form-radio v-model="answer[index]" :name="question.index" value="false" inline
                      :disabled="!editCheck" @change="evaluateRisk">No</b-form-radio>
                  </b-form-group>
                  <hr>
                </div>
              </div>
              <div class="col-6">
                <textarea v-model="observations" name="" id="" cols="30" rows="10" placeholder="Observaciónes"
                  class="p-3 col-12"></textarea>
              </div>
              <div class="p-3 col-12 border">
                <h4 class="col-12">Resultados por diagnóstico formulado:</h4>
                <div class="p-3 d-flex flex-wrap numbersGES justify-content-between">
                  <div class="p-1">
                    <span v-if="riskEvaluated !== 'Alto Riesgo'" class="status" style="background-color:#FEFFC8">
                      <img class="centerImg1 mr-3" src="@/assets/images/icons/weight.svg" width="20px">{{ riskEvaluated
                      }}
                    </span>
                    <span v-if="riskEvaluated == 'Alto Riesgo'" class="status" style="background-color:#FEEFEF">
                      <img class="centerImg1 mr-3" src="@/assets/images/icons/deny-red.svg" width="20px">{{
                          riskEvaluated
                      }}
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
              <button v-if="editCheck" @click="confirm('risk')" class="btn-create new-responsive ml-3 mx-auto my-5">
                Confirmar<span class="icon-checkmark ml-3" style="font-size:16px"> </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3 MODAL CREACIÓN y EDICION GES-->

    <b-modal id="modal-create-ges" style=" width: min-content;" hide-footer centered @hidden="employeesToRemove = []">
      <b-overlay :show="loading" rounded="sm">
<template #overlay>
    <OverlayButton clase="overlay-md">
    
    </OverlayButton>
</template>
        <div class="row" style=" width: min-content;  margin-left: auto; margin-right: auto;">
          <div class="col-12 d-flex flex-column align-items-center modalsTables"
            style="display: flex; justify-content: center;">
            <h3 class="pt-2 mb-2 font-weight-bold">{{ titleModalGes }}</h3>

            <p v-if="!editGesValue" class="mb-5">
              Asígnale un tipo de GES y un nuevo nombre
            </p>
            <!-- <div class="mt-5" v-if="loading2" id="loader2"></div> -->
            <div style="display: flex;  justify-content: center;">
              <b-tabs v-model="tabIndex" content-class="mt-5 ">
                <b-tab title="Identifica el GES">
                  <div class="mb-4">
                    <ul style=" margin: 0;padding: 0;" v-if="this.errorSVE && this.editGesValue && !loading2">
                      <li v-for="error in erroredit" :key="error" style="color: red;">
                        {{ error }}
                      </li>
                    </ul>
                    <ul style=" margin: 0;padding: 0;" v-if="this.errorSVE && getErrors.length>0">
                      <li v-for="error in getErrors" :key="error" style="color: red;">
                        {{ error }}
                      </li>
                    </ul>

                    <div class="baseline_box mb-4" tabindex="0" id="baseline_box_GES">
                      <b-form-select :disabled="editBasicInfo" class="ml-1 mt-2 mb-1 SelectCategoria"
                        v-model="selectedGES" :options="optionsGES" />
                      <label class="label-helper" for="SelectCategoria">Tipo de GES</label>
                    </div>
                    <div class="baseline_box  mb-4" tabindex="0" id="baseline_box_SVE">
                      <b-form-select :disabled="editBasicInfo" class="ml-1 mt-2 mb-1 SelectCategoria" v-model="sve"
                        :options="optionsSVE" />
                      <label class="label-helper" for="SelectCategoria">SVE</label>
                    </div>

                    <div class="baseline_box  mb-4" tabindex="0" id="baseline_box_name">
                      <input :disabled="editBasicInfo" type="text" class=" mt-4 mb-4 SelectCategoria" v-model="nameGES"
                        placeholder="Nombre del GES" />
                      <label class="label-helper" for="SelectCategoria">Nombre GES</label>
                    </div>

                    <div class="row align-content-center">
                      <div class="d-flex" style="justify-content: center;width: 45%;" v-if="!editGesValue">
                        <!-- <button :disabled="getProcessing || validGes === false" v-if="!editGesValue"
                        class="btn btn-primary" @click="saveGes()/*$bvModal.hide('modal-create-ges')*/">
                        Agregar GES
                      </button> -->
                        <button :disabled="getProcessing || validGes === false" class=" button-primary"
                          style="margin:0; padding:8px 16px; " @click="saveGes()/*$bvModal.hide('modal-create-ges')*/">
                          <span>Agregar GES</span>
                        </button>
                      </div>
                      <div class="d-flex w-50" style="justify-content: center;">
                        <!-- <button :disabled="validGes === false" class="btn btn-primary"
                        @click.prevent="addEmployeeToGES() /*createEditGes()*/">
                        Agregar empleados
                      </button> -->
                        <button :disabled="validGes === false" class=" button-primary"
                          style="margin:0; padding:8px 16px;" @click.prevent="addEmployeeToGES() /*createEditGes()*/">
                          <span class=" cta">Agregar empleados</span>
                        </button>
                      </div>
                      <div class="d-flex w-50" style="justify-content: right;" v-if="editGesValue">
                        <button class="button-danger" style="margin:0; padding:8px 16px;" @click="confirm('delete')">
                          <span class="mr-3 cta">Borrar GES</span>
                          <img src="@/assets/images/icons/delete_trash_white.svg" alt="" />
                        </button>
                      </div>
                    </div>
                  </div>
                </b-tab>
                <b-tab :disabled="validGes === false" title="Agregar empleados">
                  <div>
                    <ul style=" margin: 0;padding: 0;" v-if="this.errorSVE && this.editGesValue && !loading2">
                      <li v-for="error in erroredit" :key="error" style="color: red;">
                        {{ error }}
                      </li>
                    </ul>
                    <ul style=" margin: 0;padding: 0;" v-if="this.errorSVE  && !this.editGesValue">
                      <li v-for="error in getErrors" :key="error" style="color: red;">
                        {{ error }}
                      </li>
                    </ul>


                    <v-select class="mt-3 col-12 p-0 "
                      placeholder=" Buscar empleado por nombre o cédula" label="name_cc_sharp_id"
                      :options="employeesBySearch" v-model="employee" @search="filterEmployees"
                      @input="addTempEmployee()/*actGetEmployeeInfo(employee.id)*/">
<template slot="no-options">
     No se encontró ningún trabajador
</template>
                      
                    </v-select>

                    <!-- <div v-if="tempEmployees==''"  >
                  <img src="../../assets/images/icons/ht_icon_search_2_line.svg" 
                    style="position: absolute; bottom: 105px; left: 25px;"  />
                  </div> -->
                    <div v-if="(tempEmployees == '' && !this.items[0])"><span class="label-regular mt-2"
                        style="color: #546E7A; justify-content: center;">Aún no has buscado ningún empleado</span></div>
                    <div class=" col-12 p-0 my-5 mx-auto">
                      <div v-for="(temp, tKey) in tempEmployees" :key="tKey" class="p-2 d-flex align-items-start  "
                        style="border: 1px solid #B0BEC5;border-radius: 22px;">
                        <div class="row" style=" margin-left:0px; width: 100%;">
                          <div style=" width: 75%; ">
                            <span class="table-value" style="font-size:14px;color: #546E7A;">{{ temp.name }}</span>
                            <br>
                            <p class="label-bold" style="color: #546E7A;"><img class="centerImg1 mr-1"
                                src="@/assets/images/icons/icon_user.svg" />{{ temp.cc }}</p>

                          </div>
                          <div style=" width: 25%; align-items: center;display: flex; justify-content: end;">
                            <button class="addEmployee" @click="addIdEmployee(temp)">
                              <span class="table-value" style="font-size:14px;color: #00761A;"> + Agregar </span>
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

                  <div class=" mb-4 card-personalizada row " v-if="mostrar_table_employee" id="table_add_employee"
                    style=" right: 28px; width: 123%;">
                    <div class="card-header card-header-left">
                      <span class="label-bold" style="    line-height: inherit;font-size: 16px;color: #263238;">Personas
                        relacionadas con el GES:</span>
                    </div>
                    <div class="card-body col-12">
                      <div class="row " id="table_add_employee_into ">
                        <div class="col-12">

                          <b-table small  sticky-header no-border-collapse responsive hover :busy="getProcessingEmployees" :fields="fields" :items="items" head-variant="light"
                            class="col-12 mt-2 table-views p-0">
<template #cell(Nombre)="row">
     {{ row.item.Nombre.name }}<br />
    
    <b>c.c. {{ row.item.Nombre.cc }}</b>
</template>

<template #table-busy>
    <div class="text-center my-2 mb-3">
    
        <OverlayButton clase="overlay-md" opacity="0.6"></OverlayButton>
    
    </div>
</template>
<template #cell(option)="row">
    <!-- <span class="status deleteWorker" :style="'background-color:#FEEFEF'"
    
                              @click="forgetTempEmployee(row.item)">
    
                              <img class="centerImg1 mr-1" src="@/assets/images/icons/close.svg" width="20px" />
    
                            </span> -->
    
    <span style="cursor: pointer;" class="p-1 ">
    
                                    <img class="centerImg1 mr-1 resaltar icondelete"
    
                                      :src="require('@/assets/images/icons/delete-bin-2-line.svg')"
    
                                      @click="forgetTempEmployee(row.item)" />
    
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
                    </div>
                  </div>
                  <div class="row mt-4">
                    <div class="col-md-auto ml-auto">
                      <!-- <button :disabled="getProcessing || validGes === false" class="btn btn-primary"
                      @click.prevent="saveGes()">
                      confirmar
                    </button> -->
                      <button v-if="this.actionButton != 'Editar'" :disabled="getProcessing || validGes === false"
                        class=" button-primary" @click.prevent="saveGes()">
                        <span>Confirmar</span>
                      </button>
                      <button v-else :disabled="getProcessing || validGes === false" class=" button-primary"
                        @click.prevent="createEditGes()">
                        <span>Confirmar</span>
                      </button>
                    </div>
                    <div class="col-md-auto mr-auto">
                      <button class="button-secundary" @click.prevent="$bvModal.hide('modal-create-ges')">
                        <span>Cancelar</span>
                      </button>
                      <!-- <button class="btn btn-primary-outline" @click.prevent="$bvModal.hide('modal-create-ges')">
                      Cancelar
                    </button> -->
                    </div>
                  </div>
                </b-tab>
              </b-tabs>
            </div>
          </div>
        </div>
      </b-overlay>
    </b-modal>

    <!-- 3 MODAL trabajadores  -->

    <b-modal id="modal-employees" size="lg" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center modalsTables">
        <h3 class="mb-3 font-weight-bold">Lista de trabajadores</h3>
        <div class="mt-5" v-if="loading3" id="loader2"></div>
        <b-table v-else :items="tableGesEmployeesDetail.rows" class="col-12 mt-5 table-views p-0">
<template #cell(Nombre)="row">
     {{ row.item.Nombre.name }}<br />
    
    <b>c.c. {{ row.item.Nombre.cc }}</b>
</template>
        </b-table>
        <button class="mt-5 col-3 btn btn-success" @click="($bvModal.hide('modal-employees'))">
          Entendido
        </button>
      </div>
    </b-modal>

    <!-- 4 MODAL Confirmación-->

    <b-modal id="modal-confirm" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center modalsTables">
        <img class="centerImg1" src="@/assets/images/icons/alert-line.svg" width="20%" />
        <h3 class="pt-3 font-weight-bold">
          {{ confirmation.text }}
        </h3>
        <p class="pt-3 body_regular"><img class="centerImg1 pb-1 pl-8" src="@/assets/images/icons/alert-line.svg"
            width="28px" />
          Al confirmar no podrás recuperar los cambios.</p>

        <div class="w-100 mt-4 d-flex align-content-center">

          <div class="d-flex w-50" style="justify-content: center;">
            <button class="button-danger" style="margin:0; padding:8px 16px;"
              @click.prevent="deleteGes() /*createEditGes()*/">
              <span class=" cta mr-4">Borrar GES</span>
              <img src="@/assets/images/icons/delete_trash_white.svg" alt="" />
            </button>
          </div>
          <div class="d-flex w-50" style="justify-content: center;" @click="
          $bvModal.hide('modal-confirm')">
            <button class="button-secundary" style="margin:0; padding:8px 16px;">
              <span class="mr-3 cta">No borrar</span>
            </button>
          </div>
        </div>


      </div>
    </b-modal>

    <!-- 3 MODAL PROCESO EXITOSO  -->

    <!-- <b-modal id="modal-success" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center modalsTables">
        <img class="centerImg1" src="@/assets/images/icons/check_circle_green.svg" width="20%" />
        <h3 class="pt-5 font-weight-bold">¡Proceso exitoso!</h3>
        <p class="pt-5">{{ message.message }}</p>
        <button class="mt-5 mb-5 col-6 btn btn-success" @click="$bvModal.hide('modal-success')">
          Entendido
        </button>
      </div>
    </b-modal> -->

    <b-modal id="modal-success" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center">
        <img class="centerImg1" src="@/assets/images/icons/checkbox-circle-line.svg" />
        <h2 class="pt-5 font-weight-bold">¡Proceso exitoso!</h2>
        <label class="pb-2 table-value" style="color: #455a64; margin-bottom: 16px">{{ this.messageModal }}</label>
        <OkayModal @click="$bvModal.hide('modal-success')">
          Entendido
        </OkayModal>
      </div>
    </b-modal>

    <!-- 4 MODAL PROCESO FALLIDO -->

    <b-modal v-if="error.message" id="modal-fail" hide-footer centered>
      <div class="col-12 d-flex flex-column align-items-center modalsTables">
        <img class="centerImg1" src="@/assets/images/icons/close.svg" width="20%" />
        <h3 class="pt-5 font-weight-bold">¡Proceso fallido!</h3>
        <p class="pt-5">{{ error.message }}</p>
        <button class="mt-5 mb-5 col-6 btn btn-danger" @click="$bvModal.hide('modal-fail')">
          Entendido
        </button>
      </div>
    </b-modal>

    <!-- 3 MODAL HISTORIAL CAMBIOS  -->

  </div>

</template>

<script>
import { mapState, mapActions, mapGetters } from "vuex";
import OverlayButton from "@/components/core/overlay/overlay-button.vue";
import Pagination from "laravel-vue-pagination";
import OkayModal from "@/components/core/button/okay-modal.vue";
import OverlayGeneral from "@/components/core/overlay/overlay-general.vue";
export default {
    props: {
        risk: Boolean,

    },
    components: {
        OverlayButton,
        Pagination,
        OkayModal,
        OverlayGeneral,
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
            activeBtn: "opt",
            mostrar_table_employee: false,
            optionsGES: [
                { value: null, text: "Selecciona un tipo de Ges" },
                { value: "administrative", text: "GES Administrativo" },
                { value: "operative", text: "GES Operativo" },
            ],
            optionsSVE_F: [
                { value: null, text: "Selecciona SVE", disabled: true },
            ],
            optionsSVE: [
                { value: null, text: "Selecciona SVE", disabled: true },
            ],

            selected_C: null,
            options_C: [
                { value: null, text: "Caracterización del GES", disabled: true },
                { value: "", text: "Realizar riesgo potencial" },
                { value: "Riesgo bajo", text: "Riesgo bajo" },
                { value: "Riesgo medio", text: "Riesgo medio" },
                { value: "Riesgo alto", text: "Riesgo alto" },

            ],
            filter: "",
            sve: null,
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
            answer: [],
            editCheck: false,
            editBasicInfo: false,
            riskEvaluated: '',
            observations: '',
            newCalification: false,
            messageModal: '',
            tempEmployees: [],
            tempIdEmployees: [],
            fields: [{
                    key: 'cargo',
                    label: 'Cargo',
                    sortable: false,
                },
                {
                    key: 'nombre',
                    label: 'Nombre / C.C',
                    sortable: false,
                },
                {
                    key: 'area',
                    label: 'Área',
                    sortable: false,
                },
                {
                    key: 'option',
                    label: '',
                    sortable: false,
                }
            ],
            items: [],
            uniqueUserTable: [],
            confirmation: {},
            tabsGesEmployees: 0,
            tiposve: '',
            tiposve_F: '',
            //error: false,
            errorSVE: false,
            employeesToRemove: [],
        };

    },
    computed: {
        ...mapState("modSVE", [
            "loading",
            "loading2",
            "loading3",
            "loadinghis",
            "error",
            "erroredit",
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
        validGes() {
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
        //this.navButtonSelect[0] = "navButtonSelect";
        this.typeGes = "operative";
        let data = {
            type: this.typeGes,
        };
        this.loadRows(data);
        this.listSVE();
        // this.getHistoryGes();

    },
    watch: {
        tabsGesEmployees() {
            if (this.tabsGesEmployees === 1) {
                this.getHistoryGes()
            }
        },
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
            "actGetSVElist",
            "actGetCaract",

        ]),
        ...mapActions("modOhAnalyst", [
            "actGetEmployeeInfo",
            "actGetEmployeesBySearch",
        ]),
        ...mapActions('htGes', [
            'store',
            'indexEmployee'
        ]),

        limpiar() {
            this.sve = null;
            this.selected_C = null;
            this.filter = null;
            this.change_T("");
            this.change_C(null);

        },
        /**
         * Nuevo Ges
         */

        async saveGes() {
            this.errorSVE = true

            if (this.validGes) {
                await this.store({ name: this.nameGES, code_type_ges: this.selectedGES, sve_id: this.sve, employees: this.tempIdEmployees })
                if (this.getIsSuccess) {
                    this.$bvModal.hide('modal-create-ges')
                    this.messageModal = `Se ha agregado correctamente ${this.nameGES} GES`
                    this.$bvModal.show('modal-success')
                    this.tempEmployees = []
                    this.tempIdEmployees = []
                    this.uniqueUserTable = []
                    this.items = []
                    this.backTables()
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
            this.tempEmployees = []
            this.tempEmployees.push(this.employee)
        },

        /**
         * Agrega los id temporales de los usuarios
         */
        addIdEmployee(employee) {
            this.tempEmployees = []
            this.tempIdEmployees.push(employee.id)
            this.tempIdEmployees = this.filterUnique(this.tempIdEmployees)
            this.uniqueUserTable.push(employee)
            this.uniqueUserTable = this.filterUnique(this.uniqueUserTable)
            this.items = []
            this.uniqueUserTable.forEach(element =>
                this.items.push({ cargo: element.position_name, nombre: element.name, area: element.area_name, id: element.id })
            )
            this.mostrar_table_employee = true;
        },

        /**
         * Elimina el empleado del GES
         * @param employee
         */
        forgetTempEmployee(employee) {
            this.employeesToRemove.push(employee)
            this.tempIdEmployees = this.tempIdEmployees.filter((item) => item !== employee.id)
            this.uniqueUserTable = this.uniqueUserTable.filter((item) => item.id !== employee.id)
            this.items.length = 0;
            if (this.uniqueUserTable.length == 0) {
                this.items = []
                this.mostrar_table_employee = false;
            } else {
                this.uniqueUserTable.forEach(element =>
                    this.items.push({ cargo: element.position_name, nombre: element.name, area: element.area_name, id: element.id })
                )
            }


        },
        startTipyng() {
            clearTimeout(this.runTime);
        },
        finishTipyng() {
            this.runTime = setTimeout(() => {
                this.getFilter();
            }, 1500);
        },

        /**
         * filtra los modelos a unico
         * @param model
         * @returns {*}
         */
        filterUnique(model) {
            return model.filter(function(value, index, self) {
                return self.indexOf(value) === index;
            })
        },

        /**
         * Paginacion de los empleados al GES
         */
        paginateEmployeeGES(page = 1) {
            this.indexEmployee({ id: this.ges.id, values: { page } })
        },



        createNewGES() {
            this.mostrar_table_employee = false;
            this.actionButton = "Nuevo";
            this.titleModalGes = "Nuevo Ges";
            this.nameGES = "";
            this.selectedGES = null;
            this.sve = null;
            this.gesCreate = true;
            // this.tableEmployees(this.ges.id);
            this.editGesValue = false;
            this.tables = true;
            this.errorSVE = false;
            this.employee = null;
            this.tempEmployees = []
            this.tempIdEmployees = []
            this.uniqueUserTable = []
            this.items = []
            this.$root.$emit("bv::show::modal", "modal-create-ges");
        },

        async backTables() {
            let data = {
                type: this.typeGes,
            }
            this.loadRows(data);
            this.tables = true;
        },
        icon_Delete(id, name) {
            this.ges.id = id;
            this.gesInfo.name = name;
            this.confirm('delete');
        },
        confirm(x) {
            if (x == 'delete') {
                this.confirmation = {
                    type: x,
                    text: `¿Estás seguro de eliminar a Nombre GES ${this.gesInfo.name}?`,
                }

                this.$root.$emit("bv::hide::modal", "modal-create-ges");
                this.$root.$emit("bv::show::modal", "modal-confirm");
                return
            } else {
                this.confirmation = {
                    type: x,
                    text: `¿Estás seguro de guardar los cambios para Riesgo potencial en el GES ${this.gesInfo.name}?`
                }
                this.$root.$emit("bv::show::modal", "modal-confirm");
                return
            }
        },
        getGes_Ant(id) {
            this.tables = false;
            this.getGes(id);
        },
        async getGes(x) {
            if (!this.risk) {
                this.actGetGES(x).then(async () => {
                    this.gesInfo = this.ges
                    await this.indexEmployee({ id: this.gesInfo.id })
                    this.getEmployeesTable(this.gesInfo.id)
                });
            } else {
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
                        this.answer[i] = (this.gesPr.questions[i].response == 1 ? 'true' : 'false')
                    }
                    this.evaluateRisk()
                })
            }
        },
        getEmployeesTable(x) {
            let data = {
                id: x
            }
            this.actGetGESTableEmployees(data).then(() => {
                this.buildTableEmployeesDetail()
            });
        },
        tableEmployeesDetailPagination(page = 1) {
            let data = {
                id: this.ges.id,
                page: page
            }
            this.actGetGESTableEmployees(data).then(() => {
                this.buildTableEmployeesDetail()
            });
        },
        buildTableEmployeesDetail() {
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
                    id: x.id,
                });
            });
        },
        listSVE() {
            this.actGetSVElist().then(() => {
                this.sveList.map(x => {
                    this.optionsSVE.push({
                        value: x.id,
                        text: x.name
                    })
                })
            })
            this.optionsSVE_F = this.optionsSVE;
        },
        // listCaract(){
        //   this.actGetCaract().then(() => {
        //     this.caract.map(x => {
        //       this.optionsCaract.push({
        //         value:x.id,
        //         text:x.nameitems
        //       })
        //     })
        //   })
        // },
        onRowSelected(items) {
            this.tables = false;
            this.getGes(items[0].type.id);
        },
        editGes() {
            this.tabIndex = 0;
            this.errorSVE = false;
            this.actionButton = "Editar";
            this.editGesValue = true;
            this.titleModalGes = "Editar Ges";
            this.editBasicInfo = false;
            this.nameGES = this.ges.name;
            this.optionsSVE.map(x => {
                if (x.text == this.ges.sve) this.sve = x.value;
            })
            this.selectedGES = this.ges.type;
            this.gesCreate = false;
            this.tableEmployees(this.ges.id);
            this.items = [];
            this.tempEmployees = [];
            this.uniqueUserTable = [];
            //this.items=this.tableGesEmployeesLocal;

            if (this.ges.total_employees > 0) {

                this.getEmployeesGES.data.forEach(element =>
                    this.items.push({ cargo: element.charge, nombre: element.name, area: element.area, id: element.employee_id })
                )

                // let element = document.getElementById('table_add_employee');
                // element.classList.remove('d-none');
                this.getEmployeesGES.data.forEach(element =>
                    this.uniqueUserTable.push({ position_name: element.charge, name: element.name, area_name: element.area, id: element.employee_id })

                )

                this.mostrar_table_employee = true;

            } else this.mostrar_table_employee = false;

            this.$root.$emit("bv::show::modal", "modal-create-ges");

        },
        deleteGes() {
            this.actDeleteGES(this.ges.id).then(() => {
                if (this.error.message) {
                    this.$root.$emit("bv::hide::modal", "modal-confirm");
                    this.$root.$emit("bv::show::modal", "modal-fail");
                } else {
                    this.messageModal = `Has Borrado ${this.nameGES} GES`
                    this.$root.$emit("bv::hide::modal", "modal-confirm");
                    this.$root.$emit("bv::show::modal", "modal-success");
                    this.backTables();
                }
            });
        },
        async createEditGes() {

            this.tabIndex = 0;
            this.errorSVE = true;
            if (this.editGesValue) {
                let employees = "";
                let temporalsaveemploy = [];
                for (var i = 0; i < this.uniqueUserTable.length; i++) {
                    temporalsaveemploy.push(this.uniqueUserTable[i].id);
                    for (var k = 0; k < this.getEmployeesGES.data.length; k++) {
                        if (this.uniqueUserTable[i].id == this.getEmployeesGES.data[k].employee_id) {
                            temporalsaveemploy.pop();
                        }
                    }
                }
                for (i = 0; i < temporalsaveemploy.length; i++) {
                    employees = employees + "employees[" + i + "]=" + temporalsaveemploy[i] + "&";
                }
                let data = {
                    name: this.nameGES,
                    code_type_ges: this.selectedGES,
                    id: this.ges.id ? this.ges.id : "",
                    sve_id: this.sve,
                    employees: '',
                };

                data.employees = employees
                this.actEditGES(data).then(async () => {
                    // await this.getGes(data.id);

                    if (await this.erroredit.message == "") {

                        //Agregar empleados en caso haber agregado

                        let temporaldelemploy = [];

                        for (var i = 0; i < this.getEmployeesGES.data.length; i++) {
                            temporaldelemploy.push(this.getEmployeesGES.data[i].employee_id);
                            for (k = 0; k < this.uniqueUserTable.length; k++) {
                                if (this.getEmployeesGES.data[i].employee_id == this.uniqueUserTable[k].id) {
                                    temporaldelemploy.pop();
                                }
                            }
                        }

                        //Eliminar empleados en caso de haber quitado
                        if (temporaldelemploy.length > 0) {
                            let data = "";
                            for (let i = 0; i < temporaldelemploy.length; i++) {
                                data = data + "employee[" + i + "]=" + temporaldelemploy[i] + "&";
                            }
                            await this.deleteEmployee(this.ges.id, data);
                        }
                        if (temporalsaveemploy.length > 0) {
                            await this.addEmployee(temporalsaveemploy);
                        }


                        this.messageModal = `Los cambios de ${this.nameGES}  GES han sido guardados.`
                        this.$root.$emit("bv::hide::modal", "modal-create-ges");
                        this.$root.$emit("bv::show::modal", "modal-success");
                        this.tempIdEmployees = []
                        await this.loadRows(data);
                        await this.getGes(data.id);
                    }


                }).catch((response) => {
                    console.log('Error al editar ', response);

                });






            }



            //   }
            //   // this.errorSVE = true
            //   //  if (this.validGes) {
            //   //    await this.store({ name: this.nameGES, code_type_ges: this.selectedGES, sve_id: this.sve, employees: this.tempIdEmployees })
            //   //    alert('dentro de update mensaje',this.error.message ,this.getErrors);
            //   //   }
            //     //if (this.getIsSuccess) {
            //       alert('dentro de update 4');
            //   let data = {
            //     name: this.nameGES,
            //     code_type_ges: this.selectedGES,
            //     id: this.ges.id ? this.ges.id : "",
            //     sve_id: this.sve
            //   };
            //   this.actEditGES(data).then(async () => {
            //    // await this.getGes(data.id);
            //   });
            // //  await this.loadRows(data);
            //   this.$root.$emit("bv::show::modal", "modal-success");
            //   alert();
            //   //}
            //   }
            //   // else {
            //   //   this.actEditGES(data).then(() => {
            //   //     this.getGes(data.id);
            //   //   });
            //   // }
            //   // }   
            //   //     return
            //   //   }
            //   //   alert('¡Lo sentimos!, debes validar tu información')
        },
        async savePotencialRisk() {
            let questionsBack = await this.setDataPotencialRisk()
            let data = {
                ges: {
                    id: this.gesInfo.id,
                    characterization_code: this.riskEvaluated,
                    observations: this.observations
                },
                questions: questionsBack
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
        async setDataPotencialRisk() {
            const questionsBack = []
            for (let i = 0; i < this.answer.length; i++) {
                questionsBack.push({
                    response: (this.answer[i] == 'true' ? true : false),
                    id: this.gesPr.questions[i].id
                })
            }
            return questionsBack
        },
        getHistoryGes(page = 1) {
            this.itemsHistoryGes = [];
            this.$root.$emit("modal-history-ges")
            let id = (this.risk ? this.gesInfo.id : this.ges.id)
            this.actGetHistoryGES({ id, page }).then(() => {
                (this.fieldsHistoryGes = ["Id", "Tipo", "Fecha", "Detalles"]),
                (this.itemsHistoryGes = []);
                this.gesHistory.data.forEach((x) => {
                    this.itemsHistoryGes.push({
                        Id: x.id,
                        Tipo: x.modification_type,
                        Fecha: x.date,
                        details: x.history,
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
                id: id
            }
            this.actGetGESTableEmployees(data).then(() => {
                this.buildTableEmployees()
            });
        },
        tableEmployeesPagination(page = 1) {
            let data = {
                id: this.ges.id,
                page: page
            }
            this.actGetGESTableEmployees(data).then(() => {
                this.buildTableEmployees()
            });
        },
        buildTableEmployees() {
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
            this.actGetEmployeesBySearch(data).then(() => {
                loading(false)
            });
        },

        async deleteEmployee(ges_id, employee) {
            await this.actDeleteEmployeeGES({ ges_id, employee })
            this.tableEmployees(employee);
        },
        //Filtros Cambios en el select
        change_T(value) {
            //this.selected_C = null;
            //this.filter = null,
            // this.optionsSVE_F.forEach((item, index) => {
            //   if (this.optionsSVE_F[index].value == value) {
            //     this.tiposve_F = this.optionsSVE_F[index].text;
            //   }
            // }
            // )
            this.tiposve_F = value;
            this.valor_filtro();
        },
        change_C(value) {
            this.selected_C = value;
            this.valor_filtro();
        },
        getFilter() {
            this.valor_filtro();
        },
        valor_filtro() {
            let data = {
                type: this.typeGes,
                q: this.filter,
                characterization: this.selected_C,
                type_sve: this.tiposve_F,
            };
            this.loadRows(data);
        },

        changeTable(x) {
            this.activeBtn = x;
            if (x == "adm") {
                this.typeGes = "administrative";
                this.valor_filtro()

            } else {
                this.typeGes = "operative";
                this.valor_filtro()

            }
        },
        async loadRows(data) {
            this.actGetGESTable(data).then(() => {
                this.dataTable.fields = [{
                        key: "name",
                        label: "Nombre GES",
                    },
                    {
                        key: "people",
                        label: "Total de Personas",
                    },
                    {
                        key: "sve",
                        label: "Tipo de SVE"
                    }
                ]

                if (this.risk) {
                    this.dataTable.fields.push({
                        key: "diseases",
                        label: "N° enfermedades laborales",
                    }, {
                        key: "type",
                        label: "Caracterización GES",
                    })
                } else {
                    this.dataTable.fields.push({
                        key: "type",
                        label: "Caracterización GES",
                    })
                }

                this.dataTable.fields.push({
                    label: "",
                    key: "view",
                    //formatter: "line_deal_name",
                    sortable: true,
                })

                this.dataTable.rows = []
                this.tableGES.data.forEach((x) => {
                    let status = {};
                    switch (x.characterization_code) {
                        case null:
                            status = {
                                color: "#5D5FEF",
                                textcolor: "#5D5FEF",
                                text: "Realizar riesgo potencial",
                                id: x.id,
                            };
                            break;
                        case '':
                            status = {
                                color: "#5D5FEF",
                                textcolor: "#5D5FEF",
                                text: "Realizar riesgo potencial",
                                id: x.id,
                            };
                            break;
                        case 'Riesgo bajo':
                            status = {
                                textcolor: "#0C9E42",
                                icon: "riesgobajo.svg",
                                text: x.characterization_code,
                                id: x.id,
                            };
                            break;
                        case 'Riesgo medio':
                            status = {
                                textcolor: "#FF9900",
                                icon: "warning_orange.svg",
                                text: x.characterization_code,
                                id: x.id,
                            };
                            break;
                        case 'Riesgo alto':
                            status = {
                                textcolor: "#DA1414",
                                icon: "alarm-warning-line.svg",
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
                        diseases: x.total_diseases,
                        type: status,
                        sve: x.sve,

                    });
                });
            });
        },

        async addEmployee(ids) {
            //let id = this.editGesValue ? this.ges.id : this.newGES.id;

            let data = {
                ht_ges_id: this.ges.id,
            };

            let employees = "";
            for (var i = 0; i < ids.length; i++) {
                employees = employees + "employees[" + i + "]=" + ids[i] + "&";
            }
            data.employees = employees
            this.mostrar_table_employee = true;

            this.actSaveEmployeeGES(data).then(() => {
                //this.tableEmployees(id);
                //this.getGes(this.gesInfo.id)
                // if (this.error.message) {
                //   this.alert = {
                //     text: this.error.message,
                //     color: "danger",
                //     show:true
                //   };
                // } else {
                //   this.alert = {
                //     text: this.message.message,
                //     color: "success",
                //     show:true
                //   };
                // }
            });
        },
        evaluateRisk() {
            let answersTRUE = 0
            setTimeout(() => {
                this.answer.forEach(x => {
                    if (x == 'true') {
                        answersTRUE++
                    }
                })
                if (answersTRUE > 4) {
                    this.riskEvaluated = 'Alto Riesgo'
                    return
                } else if (answersTRUE >= 2) {
                    if (this.gesInfo.total_diseases >= 2) {
                        this.riskEvaluated = 'Alto Riesgo'
                        return
                    } else {
                        this.riskEvaluated = 'Por Definir en IPT'
                    }
                } else {
                    this.riskEvaluated = 'Por Definir en IPT'
                }
            }, 100)
        }
    },
};
</script>

<style lang="scss">
#tablesSve6Risk {
    input {
        /* body regular */
        font-family: Ubuntu;
        font-style: normal;
        font-weight: normal;
        font-size: 16px;
        line-height: 28px;
        border: 0;
        &:focus,
        &:active {
            outline: 0;
            border: 0;
            appearance: none;
            -moz-appearance: none;
            -webkit-appearance: none;
            box-shadow: none;
        }
    }
    .regular {
        border: none !important;
    } // .regular {
    //   background-color: white;
    //   color: #269887;
    // }
    .back {
        //color: #269887;
        background-color: white;
        border: none;
    }
    .infoGES {
        background: #FFFFFF;
        /* content/02 */
        border: 1px solid #CFD8DC;
        border-radius: 8px;
    }
    .numbersGES {
        justify-content: space-between;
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
        border: solid rgb(207, 207, 207) 1px; // border-radius: 10px;
        background-image: url("../../assets/images/icons/vector-seacrh-filter.svg");
        background-repeat: no-repeat;
        background-position: right center;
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
            background-color: #eef2fa; //border-radius: 10px;
            border: none;
            th {
                font-size: 14px;
                border: none;
            }
        }
        tr td {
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
    input:checked+.slider {
        background-color: #269887;
    }
    input:focus+.slider {
        box-shadow: 0 0 1px #269887;
    }
    input:checked+.slider:before {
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
    .content-toggle {
        /* _tab variants / horizontal */
        /* Auto layout */
        display: flex;
        flex-direction: row;
        align-items: center; //padding-left: 40px;
        border: none;
        box-sizing: border-box;
        position: static; //width: 376px;
        height: 56px;
        left: 28px;
        top: 228px;
        /* Inside auto layout */
        flex: none;
        order: 2;
        flex-grow: 0;
        margin: 30px 0px;
        .ges_active {
            font-family: 'Ubuntu';
            font-style: normal;
            font-weight: 700;
            font-size: 12px;
            line-height: 16px;
            /* identical to box height, or 133% */
            display: flex;
            align-items: center;
            border-bottom: 1px solid #5D5FEF;
            /* CTA/03 */
            p {
                color: #5D5FEF;
            }
        }
        .ges_inactive {
            p {
                color: #546E7A;
            }
            &:hover {
                p {
                    color: #5D5FEF;
                }
                border-bottom: 1px solid #5D5FEF;
            }
        }
        .adm {
            /* Auto layout */
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 2px;
            position: static;
            width: 16px;
            height: 16px;
            left: 128px;
            top: 12px;
            /* highlight/info/medium */
            background: #0075FF;
            border-radius: 100px;
            font-family: 'Ubuntu';
            font-style: normal;
            font-weight: 500;
            font-size: 10px;
            line-height: 11px;
            /* identical to box height */
            display: flex;
            align-items: center;
            text-align: center;
            color: #FFFFFF;
            /* Inside auto layout */
            flex: none;
            order: 2;
            flex-grow: 0;
            margin: 0px 8px;
        }
        .toggle-search {
            /* Auto layout */
            display: flex;
            flex-direction: row;
            align-items: flex-start;
            padding: 8px;
            position: static;
            left: 0%;
            right: 0%;
            top: 0%;
            bottom: 0%;
            /* CTA/00 */
            background: #ECECFF;
            /* CTA/01 */
            //border: 1px solid #C9CAFF;
            //box-sizing: border-box;
            //border-radius: 48px;
            /* Inside auto layout */
            flex: none;
            order: 0;
            flex-grow: 0;
            margin: 0px 0px;
        }
    }
    .collapsed>.when-opened,
    :not(.collapsed)>.when-closed {
        display: none;
    }
    .filtros-open {
        width: 1002px;
    }
    .filtros {
        display: flex;
        width: 100%;
        height: 216px;
        margin-bottom: 24px;
        flex-direction: column;
        /* content/00 */
        background: #FFFFFF;
        /* Bottom */
        //background-image: url("../../assets/images/icons/vector-seacrh-filter.svg");
        background-image: url("../../assets/images/platformSettings/ht_img_tablet.svg");
        background-repeat: no-repeat;
        background-position: right top;
        background-size: 20%;
        box-shadow: 0px 3px 4px rgba(0, 0, 0, 0.14);
        border-radius: 12px;
    }
}

.modal-content .modalsTables {
    .vs__dropdown-toggle {
        font-size: 15px;
        height: 50px;
        padding-left: 10px;
        border-radius: 22px;
        input {
            margin-top: 0px;
            font-family: 'Ubuntu';
            font-style: normal;
            font-weight: 400;
            font-size: 16px;
            line-height: 28px;
            /* identical to box height, or 175% */
            display: flex;
            align-items: center;
            /* content/09 */
            color: #263238;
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
    .nav {
        display: inline-flex;
    }
    .nav.nav-tabs {
        border: 1px solid #C9CAFF !important;
        border-radius: 100px;
        padding: 4px;
    }
    .nav-link.active {
        border: 0 !important;
        background-color: #5D5FEF !important;
        border-radius: 50px;
        color: #FFFFFF !important;
    }
    .nav-link:hover {
        background: #c9caff;
        border: 0 !important;
        border-radius: 50px !important;
        color: black;
    }
    .nav-tabs {
        a {
            color: black;
            padding: 8px 16px;
            border: 0 !important;
            border-radius: 50px !important;
        }
    }
    select.custom-select {
        padding: 10px 10px;
        font-size: 15px;
        height: 50px; //border-radius: 10px;
    }
    .input-vp2, // button {
    //   padding: 10px 10px;
    //   font-size: 15px;
    //   height: 50px;
    //   //border-radius: 10px;
    //   border: solid 1px gray;
    // }
    .input-vp2 {
        padding: 10px 10px;
        font-size: 15px;
        height: 50px; //border-radius: 10px;
        border: solid 1px gray;
    }
    .alert-dismissible .close {
        height: auto;
        padding: 5px;
        border: 0;
    }
    .addEmployee {
        //border-radius: 10px;
        background: none;
        border: none;
        font-size: 14px !important;
        transition: 0.2s;
        height: auto; //padding: 8px 10px;
        margin-left: 10px;
    }
    .addEmployee span:hover {
        //box-shadow: rgba(0, 0, 0, 0.185) 1px 1px 3px;
        font-weight: bold;
    }
    .vs__clear {
        padding: 5px;
        border: none;
        height: auto;
    }
    button.btn-primary {
        background-color: #5D5FEF;
        border-color: #5D5FEF;
        padding: 5px 10px;
        height: auto;
        border-radius: 8px;
    }
    button.btn-primary-outline {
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
            background-color: #eef2fa; //border-radius: 10px;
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
}

.content-loader {
    position: fixed;
    width: 100%;
    height: 100%;
    z-index: 1071;
    background-color: #fff;
    opacity: 0.9;
}

.linea {
    //padding: 15px 5px;
    margin-top: 10px;
    border-top: 1px solid #cfd8dc;
    border-image-slice: 1;
}

.card-color {
    display: flex;
    flex-direction: row;
    flex-shrink: initial;
    align-items: flex-start;
    padding: 8px;
    gap: 8px;
    width: 232px;
    height: 68px;
    /* highlight/info/background */
    background: #E6F7FF;
    /* highlight/info/light */
    border: 1.0263px solid #8DEAFF;
    border-radius: 4px;
    color: #263238 !important;
    /* Inside auto layout */
    order: 0;
    flex-grow: 0;
}

.card-color.gray {
    background: #F6FFED;
    flex-shrink: initial;
    border: 1.0263px solid #C3F0D2;
    border-radius: 4px;
}

.card-color.orange {
    background: #FFFBE6;
    flex-shrink: initial;
    border: 1.0263px solid #FFD97C;
    border-radius: 4px;
}

.card-color.red {
    background: #FFF1F0;
    flex-shrink: initial;
    border: 1.0263px solid #FFABAB;
    border-radius: 4px;
}

.resaltar {
    filter: brightness(2.0);
    &:hover {
        filter: brightness(1.0);
    }
}

.resaltar.icondelete {
    filter: brightness(5.0);
    &:hover {
        filter: brightness(1.0);
    }
}

.SelectCategoria {
    border: none !important;
    position: static;
    width: 97% !important;
    height: 28px;
    left: calc(50% - 412px/2);
    top: calc(50% - 28px/2);
    background: #FFFFFF;
    /* body regular */
    font-family: Ubuntu;
    font-style: normal;
    font-weight: normal;
    font-size: 16px !important;
    line-height: 28px;
    /* content/03 */
    color: #78909C;
    /* Inside auto layout */
    align-self: stretch;
    flex-grow: 1; //margin: 8px;
    border: 0;
    &:focus,
    &:active {
        outline: 0;
        border: 0;
        appearance: none;
        -moz-appearance: none;
        -webkit-appearance: none;
        box-shadow: none !important;
    }
}

.SelectCategoria:valid+.label-helper {
    color: #78909C;
    opacity: 1;
}

.SelectCategoria:focus+.label-helper,
.SelectCategoria:active+.label-helper {
    color: #5D5FEF;
    opacity: 1;
}

#baseline_box_GES:focus-within {
    border-color: #5D5FEF;
}

#baseline_box_SVE:focus-within {
    border-color: #5D5FEF;
}

#baseline_box_name:focus-within {
    border-color: #5D5FEF;
}

.card-header {
    width: 100%; //@errorbackground: #EDF9F0;
    border-bottom: none !important;
    border-top-left-radius: 8px !important;
    border-top-right-radius: 8px !important;
    background: #ececff !important;
    justify-content: left;
    display: flex;
}

.card-header-left {
    /* Neutral / Gray blue light */
    background: #f5f5f5;
    /* Inside Auto Layout */
    flex: none;
    order: 0;
    align-self: stretch;
    flex-grow: 0;
    border-bottom: none;
    widows: 100%;
    border-top-left-radius: 8px !important;
    border-top-right-radius: 8px !important;
}

.card-personalizada {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 0px;
    position: relative;
    background: #ffffff;
    border: 0px solid #eceff1 !important;
    box-sizing: border-box;
    box-shadow: 0px 6px 24px rgba(110, 116, 134, 0.2);
    border-radius: 12px !important;
    flex: none;
    order: 0;
    flex-grow: 0; //margin: 24px 0px;
}

.modal-content .modalsTables .vs__clear {
    display: none;
}

.modal-content .modalsTables .vs__dropdown-toggle input {
    /* body regular */
    font-family: 'Ubuntu';
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 28px;
    margin-left: 12px;
    /* identical to box height, or 175% */
    display: flex;
    align-items: center;
    /* content/09 */
    color: #263238;
}

.with-image-left {
    background: url('../../assets/images/icons/ht_icon_search_2_line.svg') no-repeat scroll 6px 10px;
    padding-left: 30px;
}

.buscar-ges {
    /* Auto layout */
    display: flex;
    flex-direction: row;
    align-items: center;
    padding: 8px 12px;
    position: relative;
    width: 100%;
    height: 44px; //left: 30px;
    margin-top: 24px;
    background: #ffffff;
    /* content/03 */
    border: 1px solid #b0bec5;
    border-radius: 22px;
    /* Inside auto layout */
    flex: none;
    order: 0;
    flex-grow: 1;
    margin: 16px 0px;
}

.buscar-empleado .form-control {
    border: 0px !important;
    font-family: Ubuntu !important;
    font-style: normal !important;
    font-weight: normal !important;
    font-size: 16px !important;
    line-height: 28px !important;
}
</style>
