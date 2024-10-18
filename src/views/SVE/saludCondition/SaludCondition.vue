<template>
  <div id="diagnosticsForm">
    <div class="mb-4">
      <h1 class="mb-4">Condiciones de salud</h1>
      <div class="col-md-6">
        <SelectSearch
          placeholder="Seleccionar Empleado"
          name="name"
          label="Empleado"
          :options="employess"
          :loading="loading"
          :disabled="false"
          :value="employee"
          @input="(value) => selectedEmployee(value)"
          @search="(value) => searchEmployee(value)"
        />
      </div>
    </div>

    <template v-if="employee">
      <div class="row mb-5">
        <div class="col-md-12">
          <InformationEmployee :employee="employee" />
        </div>
      </div>

      <b-row class="mt-5 mb-5">
        <b-col cols="auto" class="mr-auto">
          <strong>Examenes Médicos generales de Planta</strong>
        </b-col>
        <b-col cols="auto">
          <button class="button-primary" @click.prevent="() => newExamen()">
            <span
              >Agregar nuevo examén
              <img class="pl-1 mb-1" src="@/assets/images/icons/add.svg"
            /></span>
          </button>
        </b-col>
      </b-row>

      Tabla

      <!-- Encuesta de morbilidad sentida -->
      <div>
        <b-row class="mt-5 mb-5">
          <b-col cols="auto" class="mr-auto">
            <strong>Encuestas de morbilidad sentida</strong>
          </b-col>
          <b-col cols="auto">
            <button class="button-primary" @click.prevent="() => {}">
              <span
                >Agregar nueva encuesta
                <img class="pl-1 mb-1" src="@/assets/images/icons/add.svg"
              /></span>
            </button>
          </b-col>
        </b-row>
        <b-row class="mt-5 mb-5">
          <b-col cols="12"> Tabla </b-col>
        </b-row>
      </div>
    </template>

    <template v-else>
      <b-col cols="12" sm="6" class="mt-5 text-center">
        <img
          class="centerImg1"
          src="@/assets/modules/health-tracker/img/pill.svg"
          width="50%"
          alt="logo"
        />
      </b-col>
    </template>

    <!-- 3 MODAL PROCESO EXITOSO  -->
    <modal-success :messageModal="messageModal" />

    <!-- 4 MODAL PROCESO FALLIDO -->
    <modal-error :error="error" />
  </div>
</template>

<script>
import ModalSuccess from "@/views/SVE/modals/ModalSuccess.vue";
import ModalError from "@/views/SVE/modals/ModalError.vue";
import InformationEmployee from "../matrizIper/components/InformationEmployee.vue";
import SelectSearch from "../matrizIper/components/SelectSearch.vue";
import { getEmployees } from "@/services/health-tracker/matrizIper/service";
export default {
  components: {
    ModalSuccess,
    ModalError,
    InformationEmployee,
    SelectSearch,
  },
  data: () => ({
    employess: [],
    loading: false,
    search: "",
    abortController: null,
    employee: null,
    messageModal: "",
    error: {},
    idEmploployee: null,
  }),
  methods: {
    selectedEmployee(value) {
      const me = this;
      me.employee = value;
      me.$router.push({
        name: "sve",
        params: {
          category: "salud-condition",
          type: me.employee?.id ? me.employee?.id : null,
        },
      });
    },
    async loadEmployess() {
      const me = this;
      me.loading = true;
      me.employess = [];
      if (me.abortController) {
        me.abortController.abort(); // Cancela la petición anterior
      }

      me.abortController = new AbortController();
      const signal = me.abortController.signal;
      try {
        const { result } = await getEmployees(
          {
            search: me.search,
          },
          signal
        );
        me.employess = result;
      } catch (error) {
        console.log(error);
      } finally {
        me.loading = false;
      }
    },
    searchEmployee(value) {
      const me = this;
      me.search = value;
      me.loadEmployess();
    },
    newExamen() {
      const me = this;
      me.$router.push({
        name: "ExamenPage",
        params: { category: "salud-condition", type: me.employee?.id },
      });
    },
    // changedEmployee({ id }) {
    //   const me = this;
    //   me.id_selected_employee = id;
    //   me.$router.push({
    //     name: "sve",
    //     params: {
    //       category: "diagnostics-register",
    //       type: id ? id : null,
    //     },
    //   });
    //   me.loadDiagnostics();
    // },
    createPCL() {
      const me = this;
      me.$router.push({
        name: "addPCL",
        params: { employee_id: me.id_selected_employee, is_edit: true },
      });
    },
  },
  async mounted() {
    const me = this;
    await me.loadEmployess();
    if (me.$route.params.type) {
      me.idEmploployee = me.$route.params.type;
      const record = me.employess.find((x) => x.id == me.idEmploployee);
      if (record) {
        me.employee = record;
      }
    }
  },
};
</script>

<style lang="scss" />
