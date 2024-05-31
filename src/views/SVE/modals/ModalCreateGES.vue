<template>
  <b-modal
    id="modal-create-ges"
    style="width: min-content"
    hide-footer
    centered
    @hidden="resetModal"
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
            Asignale un tipo de GES, SVE y un nombre
          </p>
          <div
            style="
              display: flex;
              justify-content: center;
              flex-direction: column;
            "
          >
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
                </div>
              </b-tab>
              <b-tab :disabled="validGes === false" title="Agregar empleados">
                <div>
                  <UploadFile />
                </div>
                <div>
                  <v-select
                    class=""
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
                      class="card_add_employee"
                    >
                      <div class="row" style="margin-left: 0px; width: 100%">
                        <div style="width: 70%">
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
                            width: 30%;
                            align-items: center;
                            display: flex;
                            justify-content: end;
                          "
                        >
                          <button @click.prevent="addIdEmployee(temp)">
                            + Agregar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="mb-5 card-personalizada row"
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
                            <span style="cursor: pointer" class="p-2">
                              <img
                                class="centerImg1 mr-1 resaltar icondelete"
                                :src="
                                  require('@/assets/images/icons/delete-bin-2-line.svg')
                                "
                                @click.prevent="forgetTempEmployee(row.item)"
                              />
                            </span>
                          </template>
                        </b-table>
                      </div>
                    </div>
                  </div>
                </div>
              </b-tab>
            </b-tabs>
            <AlertComponent />
            <div class="row align-content-center justify-content-center">
              <div
                class="d-flex justify-content-center"
                style="justify-content: center; width: 45%"
                v-if="!editGesValue"
              >
                <button
                  :disabled="getProcessing || validGes === false"
                  class="button_primary"
                  @click.prevent="saveGes()"
                >
                  <span>Guardar GES</span>
                  <b-spinner v-if="getProcessing" />
                </button>
              </div>
              <button
                class="button-secundary"
                @click.prevent="$bvModal.hide('modal-create-ges')"
              >
                <span>Cancelar</span>
              </button>
            </div>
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
import { mapState, mapActions, mapGetters } from "vuex";
import AlertComponent from "../components/AlertComponent.vue";
import UploadFile from "../components/UploadFile.vue";
export default {
  components: {
    OverlayButton,
    Input,
    Select,
    Date,
    AlertComponent,
    UploadFile,
  },
  props: {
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
    actionButton: {
      type: String,
      default: () => "",
    },
  },
  data() {
    return {
      tabIndex: 0,
      optionsGES: [
        { id: "administrative", name: "GES Administrativo" },
        { id: "operative", name: "GES Operativo" },
      ],
      fields: [
        {
          key: "cargo",
          label: "Cargo",
          sortable: false,
        },
        {
          key: "nombre",
          label: "Nombre / C.C",
          sortable: false,
        },
        {
          key: "area",
          label: "Área",
          sortable: false,
        },
        {
          key: "option",
          label: "",
          sortable: false,
        },
      ],
      tempEmployees: [],
      tempIdEmployees: [],
      items: [],
      uniqueUserTable: [],
      formData: {
        selectedGES: null,
        sve: null,
        nameGES: "",
      },
      employee: null,
      alert: {},
      mostrar_table_employee: false,
    };
  },
  computed: {
    ...mapState("modOhAnalyst", ["employeesBySearch"]),
    ...mapGetters("htGes", [
      "getProcessingEmployees",
      "getIsSuccess",
      "getProcessing",
    ]),
    validGes() {
      const me = this;
      return !!(
        me.formData.selectedGES &&
        me.formData.sve &&
        me.formData.nameGES
      );
    },
  },
  methods: {
    ...mapActions("modOhAnalyst", [
      "actGetEmployeeInfo",
      "actGetEmployeesBySearch",
    ]),
    ...mapActions("htGes", ["store"]),
    async saveGes() {
      const me = this;
      await me.store({
        name: me.formData?.nameGES,
        code_type_ges: me.formData?.selectedGES?.id,
        sve_id: me.formData?.sve?.id,
        employees: me.tempIdEmployees,
      });
      if (me.getIsSuccess) {
        me.$bvModal.hide("modal-create-ges");
        me.messageModal = `Se ha agregado correctamente ${me.nameGES} GES`;
        me.$bvModal.show("modal-success");
        me.$emit("updateTable", me.formData.selectedGES.id);
      }
    },
    filterEmployees(search, loading) {
      loading(true);
      let data = {
        search: search,
      };
      this.actGetEmployeesBySearch(data).then(() => {
        loading(false);
      });
    },
    addTempEmployee() {
      const me = this;
      me.tempEmployees = [];
      me.tempEmployees.push(me.employee);
    },
    addIdEmployee(employee) {
      const me = this;
      me.tempEmployees = [];
      me.employee = null;
      me.tempIdEmployees.push(employee.id);
      me.tempIdEmployees = me.filterUnique(me.tempIdEmployees);
      me.uniqueUserTable.push(employee);
      me.uniqueUserTable = me.filterUnique(me.uniqueUserTable);
      me.items = [];
      me.uniqueUserTable.forEach((element) =>
        me.items.push({
          cargo: element.position_name,
          nombre: element.name,
          area: element.area_name,
          id: element.id,
        })
      );
      me.mostrar_table_employee = true;
    },
    filterUnique(model) {
      return model.filter(function (value, index, self) {
        return self.indexOf(value) === index;
      });
    },
    forgetTempEmployee(employee) {
      const me = this;
      me.employeesToRemove.push(employee);
      me.tempIdEmployees = me.tempIdEmployees.filter(
        (item) => item !== employee.id
      );
      me.uniqueUserTable = me.uniqueUserTable.filter(
        (item) => item.id !== employee.id
      );
      me.items.length = 0;
      if (me.uniqueUserTable.length == 0) {
        me.items = [];
        me.mostrar_table_employee = false;
      } else {
        me.uniqueUserTable.forEach((element) =>
          me.items.push({
            cargo: element.position_name,
            nombre: element.name,
            area: element.area_name,
            id: element.id,
          })
        );
      }
    },
    resetModal() {
      const me = this;
      me.tabIndex = 0;
      me.tempEmployees = [];
      me.tempIdEmployees = [];
      me.uniqueUserTable = [];
      me.items = [];
      me.mostrar_table_employee = false;
      me.errorSVE = false;
      me.employee = null;
      me.formData = {
        selectedGES: null,
        sve: null,
        nameGES: "",
      };
    },
  },
};
</script>
<style lang="scss">
.button_primary {
  display: flex;
  align-items: center;
  background-color: #5d5fef;
  height: 40px;
  border-radius: 8px;
  font-size: 18px;
  gap: 10px;
  border: none;
  color: white;
  padding: 15px;
}
.card_add_employee {
  display: flex;
  align-items: center;
  border: 1px solid #eceff1;
  border-radius: 8px;
  padding: 8px;
}
.card_add_employee button {
  border: none;
  background: #f6ffed;
  border-radius: 8px;
  color: #00761a;
  font-size: 16px;
  font-weight: 500;
  display: flex;
  height: 40px;
  align-items: center;
}
</style>
