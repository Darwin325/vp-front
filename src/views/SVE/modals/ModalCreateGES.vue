<template>
  <b-modal
    id="modal-create-ges"
    style="width: min-content"
    hide-footer
    centered
    @hidden="resetModal"
    :noCloseOnBackdrop="getProcessing"
    :noCloseOnEsc="getProcessing"
    :hideHeaderClose="getProcessing"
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

          <p class="mb-5">Asignale un tipo de GES, SVE y un nombre</p>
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
                <div class="mb-5" v-if="usersNotExist.length > 0">
                  <b-alert
                    dismissible
                    variant="danger"
                    show
                    @dismissed="usersNotExist = []"
                  >
                    <p>Empleados que no estan registrados.</p>
                    <ul class="pl-1">
                      <li v-for="(error, index) in usersNotExist" :key="index">
                        <strong style="font-weight: bold !important"
                          >{{ error?.cc }} - {{ error?.name }}</strong
                        >
                      </li>
                    </ul>
                  </b-alert>
                </div>
                <div class="mb-5" v-if="notBelongUsers.length > 0">
                  <b-alert
                    dismissible
                    variant="danger"
                    show
                    @dismissed="notBelongUsers = []"
                  >
                    <p>Empleados que no estan dentro de la misma ubicación.</p>
                    <ul class="pl-1">
                      <li v-for="(error, index) in notBelongUsers" :key="index">
                        <strong style="font-weight: bold !important"
                          >{{ error?.cc }} - {{ error?.name }}</strong
                        >
                      </li>
                    </ul>
                  </b-alert>
                </div>
                <div>
                  <UploadFile @uploadFile="uploadFile" />
                </div>
                <div class="mb-5 mt-4">
                  <v-select
                    class=""
                    placeholder=" Buscar empleado por nombre o cédula"
                    label="name_cc_sharp_id"
                    :options="employeesSearch"
                    v-model="employee"
                    @search="filterEmployees"
                    @input="addTempEmployee()"
                    :disabled="getProcessingEmployees"
                  >
                    <template slot="no-options">
                      No se encontró ningún trabajador
                    </template>
                  </v-select>
                </div>
                <div
                  class="mb-5 card-personalizada row"
                  id="table_add_employee"
                  style="right: 28px; width: 123%"
                >
                  <div class="card-header card-header-left">
                    <h1
                      class="label-bold"
                      style="
                        line-height: inherit;
                        font-size: 16px;
                        color: #263238;
                        margin-bottom: 0px;
                      "
                    >
                      Personas relacionadas con el GES
                      <b-badge class="ml-2">Total: {{ total }}</b-badge>
                    </h1>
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
                          class="col-12 mt-2 table-views"
                          show-empty
                        >
                          <template #table-busy>
                            <div class="text-center my-2 mb-3">
                              <OverlayButton></OverlayButton>
                            </div>
                          </template>
                          <template #empty>
                            <div class="text-center my-2">
                              <h2>Sin datos para mostrar</h2>
                            </div>
                          </template>
                          <template #cell(option)="row">
                            <button
                              class="p-2 button_delete_item"
                              :disabled="getProcessing"
                              @click.prevent="forgetTempEmployee(row.item.id)"
                            >
                              <img
                                class="centerImg1 mr-1 resaltar icondelete"
                                :src="
                                  require('@/assets/images/icons/delete-bin-2-line.svg')
                                "
                              />
                            </button>
                          </template>
                        </b-table>
                      </div>
                      <div
                        class="col-12 cont-pagination my-5 d-flex justify-content-center"
                      >
                        <Pagination
                          :data="tablesPages"
                          :limit="10"
                          @pagination-change-page="loadRowsPag"
                        ></Pagination>
                      </div>
                    </div>
                  </div>
                </div>
              </b-tab>
            </b-tabs>
            <AlertComponent :record="record" />
            <div class="row align-content-center justify-content-center">
              <div>
                <button
                  :disabled="
                    getProcessing ||
                    validGes === false ||
                    getProcessingEmployees
                  "
                  class="button_primary mr-4"
                  @click.prevent="saveGes()"
                >
                  <span>{{ record?.id ? "Editar" : "Guardar" }} GES</span>
                  <b-spinner v-if="getProcessing" />
                </button>
              </div>
              <button
                class="button-secundary"
                :disabled="getProcessing"
                @click.prevent="$bvModal.hide('modal-create-ges')"
              >
                <span>Cancelar</span>
              </button>
            </div>
            <div class="mt-4" v-if="errors.length > 0">
              <b-alert
                dismissible
                v-for="(error, index) in errors"
                :key="index"
                show
                variant="danger"
              >
                {{ error }}
              </b-alert>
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
import Pagination from "laravel-vue-pagination";

export default {
  components: {
    OverlayButton,
    Input,
    Select,
    Date,
    AlertComponent,
    UploadFile,
    Pagination,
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
    optionsSVE: {
      type: Array,
      default: () => [],
    },
    record: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      tabIndex: 0,
      employee: null,
      formData: {
        selectedGES: null,
        sve: null,
        nameGES: "",
        file: null,
      },
      optionsGES: [
        { id: "administrative", name: "GES Administrativo" },
        { id: "operative", name: "GES Operativo" },
      ],
      fields: [
        {
          key: "nombre",
          label: "Nombre / C.C",
          sortable: false,
        },
        {
          key: "cargo",
          label: "Cargo",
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
      items: [],
      employeesSearch: [],
      employeesIds: [],
      errors: [],
      notBelongUsers: [],
      usersNotExist: [],
      total: 0,
      page: 0,
      tablesPages: {},
    };
  },
  watch: {
    employeesBySearch() {
      const me = this;
      me.filterEmployeesSearch();
    },
    record() {
      const me = this;
      if (me.record) {
        me.formData = me.record;
        me.loadEmployeesById();
      }
    },
  },
  computed: {
    ...mapState("modOhAnalyst", ["employeesBySearch"]),
    ...mapGetters("htGes", [
      "getProcessingEmployees",
      "getIsSuccess",
      "getProcessing",
      "getErrors",
      "getEmployeesGES",
      "getUsersNotAdded",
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
    ...mapActions("htGes", ["store", "indexEmployee", "editGes"]),
    ...mapActions("modSVE", ["actGetGESTableEmployees", "actEditGES"]),
    async saveGes() {
      const me = this;
      me.errors = [];
      me.notBelongUsers = [];
      me.usersNotExist = [];
      const formData = new FormData();
      if (me.formData.file) formData.append("file", me.formData.file);
      formData.append("name", me.formData?.nameGES);
      formData.append("code_type_ges", me.formData?.selectedGES?.id);
      formData.append("sve_id", me.formData?.sve?.id);
      formData.append("employees", me.employeesIds);

      if (me.record?.id) {
        formData.append("id", me.record.id);
        await me.editGes({ formData, id: me.record.id });
      } else {
        await me.store(formData);
      }

      if (me.getErrors) {
        if (me.getErrors?.response) {
          if (me.getErrors?.response?.data) {
            const { data } = me.getErrors?.response;
            if (data?.message) {
              if (data?.message?.employees)
                me.errors.push(data?.message?.employees[0]);
            }
          }
        } else {
          me.$bvToast.toast("Error en el servidor, vuelve a intentarlo", {
            title: "Error al crear GES",
            autoHideDelay: 3000,
            appendToast: true,
            variant: "danger",
            solid: true,
          });
        }
      }

      if (me.getIsSuccess) {
        me.$bvModal.hide("modal-create-ges");
        let messageModal = `Se ha ${
          me.record?.id ? "actualizado" : "creado"
        } correctamente el GES ${me.formData.nameGES}`;

        if (me.getUsersNotAdded) {
          const total =
            me.employeesIds.length +
            (me.getUsersNotAdded?.totalUsersInFile -
              me.getUsersNotAdded?.totalUsersNotAdded);
          messageModal = `Se ha ${
            me.record?.id ? "actualizado" : "creado"
          } correctamente el GES ${
            me.formData.nameGES
          } y se agregaron ${total} Empleados`;
        }
        me.$bvModal.show("modal-success");
        me.$emit("updateTable", me.formData.selectedGES.id, messageModal);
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
      me.items.push({
        cargo: me.employee.position_name,
        nombre: `${me.employee.name} - ${me.employee.cc}`,
        area: me.employee.area_name,
        id: me.employee.id,
      });
      me.employee = null;
      me.total = me.items.length;
      me.filterEmployeesSearch();
    },
    filterEmployeesSearch() {
      const me = this;
      me.employeesSearch = [];
      me.employeesIds = [];
      me.employeesSearch = me.employeesBySearch.filter((x) => {
        return !me.items.some((y) => y.id === x.id);
      });
      me.employeesIds = me.items.map((x) => {
        return x.id;
      });
    },
    forgetTempEmployee(id) {
      const me = this;
      const index = me.items.findIndex((x) => x.id === id);
      me.items.splice(index, 1);
      me.filterEmployeesSearch();
    },
    resetModal() {
      const me = this;
      me.tabIndex = 0;
      me.employeesSearch = [];
      me.employeesIds = [];
      me.items = [];
      me.errors = [];
      me.notBelongUsers = [];
      me.usersNotExist = [];
      me.employee = null;
      me.total = 0;
      me.page = 0;
      me.tablesPages = {};
      me.formData = {
        selectedGES: null,
        sve: null,
        nameGES: "",
      };
    },
    uploadFile(file) {
      const me = this;
      me.formData.file = file;
    },
    loadEmployeesById() {
      const me = this;
      let data = {
        id: me.record.id,
        page: me.page,
      };
      me.indexEmployee(data).then(() => {
        me.getEmployeesGES.data.forEach((x) => {
          me.items.push({
            cargo: x.charge,
            nombre: `${x.name} - ${x.cc}`,
            area: x.area,
            id: x.employee_id,
          });
        });
        me.total = me.getEmployeesGES.meta.total;
        me.tablesPages = me.getEmployeesGES;
      });
    },
    loadRowsPag(page = 1) {
      const me = this;
      me.page = page;
      me.loadEmployeesById();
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
.button_delete_item {
  border: none;
  background-color: white;
}
</style>
