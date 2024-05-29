<template>
  <b-modal
    id="modal-create-ges"
    style="width: min-content"
    hide-footer
    centered
    @hidden="employeesToRemove = []"
  >
    <b-overlay :show="loading" rounded="sm">
      <template #overlay>
        <OverlayButton clase="overlay-md"> </OverlayButton>
      </template>
      <div
        class="row"
        style="
          width: min-content;
          margin-left: auto;
          margin-right: auto;
          position: relative;
          z-index: 1;
        "
      >
        <div
          class="col-12 d-flex flex-column align-items-center modalsTables"
          style="display: flex; justify-content: center"
        >
          <h3 class="pt-2 mb-2 font-weight-bold">{{ titleModalGes }}</h3>

          <p v-if="!editGesValue" class="mb-5">
            Asígnale un tipo de GES y un nuevo nombre
          </p>
          <div style="display: flex; justify-content: center">
            <b-tabs v-model="tabIndex" content-class="mt-5 ">
              <b-tab title="Identifica el GES">
                <div class="mb-4">
                  <div class="pt-2">
                    <Select
                      label="Tipo de GES"
                      class="mb-5"
                      name="type_ges"
                      :options="optionsGES"
                      :value="formData.selectedGES"
                      v-model="formData.selectedGES"
                    />
                    <Select
                      label="Tipo de SVE"
                      name="sve"
                      class="mb-5"
                      :options="optionsSVE"
                      :value="formData.sve"
                      v-model="formData.sve"
                    />
                    <div class="">
                      <Input
                        label="Nombre GES"
                        class="mb-5"
                        name="nameGES"
                        :value="formData.nameGES"
                        @input="
                          (event) => (formData.nameGES = event.target.value)
                        "
                      />
                    </div>
                  </div>
                  <div class="row align-content-center justify-content-center">
                    <div
                      class="d-flex justify-content-center"
                      style="justify-content: center; width: 45%"
                      v-if="!editGesValue"
                    >
                      <button
                        :disabled="getProcessing || validGes === false"
                        class="button-primary"
                        style="margin: 0; padding: 8px 16px"
                        @click="saveGes()"
                      >
                        <span>Guardar GES</span>
                      </button>
                    </div>
                  </div>
                </div>
              </b-tab>
              <b-tab :disabled="validGes === false" title="Agregar empleados">
                <div>
                  <!-- <ul
                    style="margin: 0; padding: 0"
                    v-if="this.errorSVE && this.editGesValue && !loading2"
                  >
                    <li
                      v-for="error in erroredit"
                      :key="error"
                      style="color: red"
                    >
                      {{ error }}
                    </li>
                  </ul>
                  <ul
                    style="margin: 0; padding: 0"
                    v-if="this.errorSVE && !this.editGesValue"
                  >
                    <li
                      v-for="error in getErrors"
                      :key="error"
                      style="color: red"
                    >
                      {{ error }}
                    </li>
                  </ul> -->

                  <v-select
                    class="mt-3 col-12 p-0"
                    placeholder=" Buscar empleado por nombre o cédula"
                    label="name_cc_sharp_id"
                    :options="employeesBySearch"
                    v-model="employee"
                    @search="filterEmployees"
                    @input="addTempEmployee()"
                  >
                    <template slot="no-options">
                      No se encontró ningún trabajador
                    </template>
                  </v-select>
                  <div v-if="tempEmployees == '' && !this.items[0]">
                    <span
                      class="label-regular mt-2"
                      style="color: #546e7a; justify-content: center"
                      >Aún no has buscado ningún empleado</span
                    >
                  </div>
                  <div class="col-12 p-0 my-5 mx-auto">
                    <div
                      v-for="(temp, tKey) in tempEmployees"
                      :key="tKey"
                      class="p-2 d-flex align-items-start"
                      style="border: 1px solid #b0bec5; border-radius: 22px"
                    >
                      <div class="row" style="margin-left: 0px; width: 100%">
                        <div style="width: 75%">
                          <span
                            class="table-value"
                            style="font-size: 14px; color: #546e7a"
                            >{{ temp.name }}</span
                          >
                          <br />
                          <p class="label-bold" style="color: #546e7a">
                            <img
                              class="centerImg1 mr-1"
                              src="@/assets/images/icons/icon_user.svg"
                            />{{ temp.cc }}
                          </p>
                        </div>
                        <div
                          style="
                            width: 25%;
                            align-items: center;
                            display: flex;
                            justify-content: end;
                          "
                        >
                          <button
                            class="addEmployee"
                            @click="addIdEmployee(temp)"
                          >
                            <span
                              class="table-value"
                              style="font-size: 14px; color: #00761a"
                            >
                              + Agregar
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <b-alert
                    v-model="alert.show"
                    :variant="alert.color"
                    dismissible
                    >{{ alert.text }}</b-alert
                  >
                </div>

                <div
                  class="mb-4 card-personalizada row"
                  v-if="mostrar_table_employee"
                  id="table_add_employee"
                  style="right: 28px; width: 123%"
                >
                  <div class="card-header card-header-left">
                    <span
                      class="label-bold"
                      style="
                        line-height: inherit;
                        font-size: 16px;
                        color: #263238;
                      "
                      >Personas relacionadas con el GES:</span
                    >
                  </div>
                  <div class="card-body col-12">
                    <div class="row" id="table_add_employee_into ">
                      <div class="col-12">
                        <b-table
                          small
                          sticky-header
                          no-border-collapse
                          responsive
                          hover
                          :busy="getProcessingEmployees"
                          :fields="fields"
                          :items="items"
                          head-variant="light"
                          class="col-12 mt-2 table-views p-0"
                        >
                          <template #cell(Nombre)="row">
                            {{ row.item.Nombre.name }}<br />

                            <b>c.c. {{ row.item.Nombre.cc }}</b>
                          </template>

                          <template #table-busy>
                            <div class="text-center my-2 mb-3">
                              <OverlayButton
                                clase="overlay-md"
                                opacity="0.6"
                              ></OverlayButton>
                            </div>
                          </template>
                          <template #cell(option)="row">
                            <span style="cursor: pointer" class="p-1">
                              <img
                                class="centerImg1 mr-1 resaltar icondelete"
                                :src="
                                  require('@/assets/images/icons/delete-bin-2-line.svg')
                                "
                                @click="forgetTempEmployee(row.item)"
                              />
                            </span>
                          </template>
                        </b-table>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="row mt-4">
                  <div class="col-md-auto ml-auto">
                    <button
                      v-if="this.actionButton != 'Editar'"
                      :disabled="getProcessing || validGes === false"
                      class="button-primary"
                      @click.prevent="saveGes()"
                    >
                      <span>Confirmar</span>
                    </button>
                    <button
                      v-else
                      :disabled="getProcessing || validGes === false"
                      class="button-primary"
                      @click.prevent="createEditGes()"
                    >
                      <span>Confirmar</span>
                    </button>
                  </div>
                  <div class="col-md-auto mr-auto">
                    <button
                      class="button-secundary"
                      @click.prevent="$bvModal.hide('modal-create-ges')"
                    >
                      <span>Cancelar</span>
                    </button>
                  </div>
                </div>
              </b-tab>
            </b-tabs>
          </div>
        </div>
      </div>
    </b-overlay>
  </b-modal>
</template>

<script>
import useInputs from "@/components/general/Inputs";
const { Input, Select, Date } = useInputs();
import OverlayButton from "@/components/core/overlay/overlay-button.vue";
import { mapState, mapActions } from "vuex";
export default {
  components: {
    OverlayButton,
    Input,
    Select,
    Date,
  },
  props: {
    employeesToRemove: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    titleModalGes: {
      type: String,
      default: () => "",
    },
    editGesValue: {
      type: Boolean,
      default: () => false,
    },
    optionsSVE: {
      type: Array,
      default: () => [],
    },
    getProcessing: {
      type: Boolean,
      default: () => false,
    },
    validGes: {
      type: Boolean,
      default: () => false,
    },
    tabIndex:{
      type: Number,
      default: () => 0
    },
    actionButton:{
      type: String,
      default: () => ""
    }
  },
  data() {
    return {
      optionsGES: [
        { id: "administrative", name: "GES Administrativo" },
        { id: "operative", name: "GES Operativo" },
      ],
      formData: {
        selectedGES: null,
        sve: null,
        nameGES: "",
      },
      employee: {},
      tempEmployees: [],
      items: [],
      alert: {},
      mostrar_table_employee: false,
    };
  },
  computed: {
    ...mapState("modOhAnalyst", ["employeeInfo", "employeesBySearch"]),
  },
  methods: {
    ...mapActions("modOhAnalyst", [
      "actGetEmployeeInfo",
      "actGetEmployeesBySearch",
    ]),
    saveGes() {},
    filterEmployees(search, loading) {
      loading(true);
      let data = {
        search: search,
      };
      this.actGetEmployeesBySearch(data).then(() => {
        loading(false);
      });
    },
    /**
     * Agregar empleados temporales
     */
     addTempEmployee() {
      this.tempEmployees = [];
      this.tempEmployees.push(this.employee);
    },
    addIdEmployee(employee) {
      this.tempEmployees = [];
      this.tempIdEmployees.push(employee.id);
      this.tempIdEmployees = this.filterUnique(this.tempIdEmployees);
      this.uniqueUserTable.push(employee);
      this.uniqueUserTable = this.filterUnique(this.uniqueUserTable);
      this.items = [];
      this.uniqueUserTable.forEach((element) =>
        this.items.push({
          cargo: element.position_name,
          nombre: element.name,
          area: element.area_name,
          id: element.id,
        })
      );
      this.mostrar_table_employee = true;
    },
  },
};
</script>
<style lang="scss">
.modal-content .modalsTables {
  .vs__dropdown-toggle {
    font-size: 15px;
    height: 50px;
    padding-left: 10px;
    border-radius: 22px;
    input {
      margin-top: 0px;
      font-family: "Ubuntu";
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
    border: 1px solid #c9caff !important;
    border-radius: 100px;
    padding: 4px;
  }
  .nav-link.active {
    border: 0 !important;
    background-color: #5d5fef !important;
    border-radius: 50px;
    color: #ffffff !important;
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
  .input-vp2, 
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
    background-color: #5d5fef;
    border-color: #5d5fef;
    padding: 5px 10px;
    height: auto;
    border-radius: 8px;
  }
  button.btn-primary-outline {
    background-color: #ffffff;
    border-color: #5d5fef;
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
</style>
