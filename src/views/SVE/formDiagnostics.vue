<template>
  <div id="diagnosticsForm">
    <div class="mb-4">
      <worker-data @change:employee="changedEmployee" />
    </div>

    <template v-if="showInformation">
      <worker-information :id="id_selected_employee" />

      <b-row class="mt-5 mb-5">
        <b-col cols="auto" class="mr-auto">
          <strong>Diagnósticos Registrados</strong>
        </b-col>
        <b-col cols="auto">
          <button
            v-if="canWithCode('oh-analyst')"
            class="button-primary"
            @click.prevent="
              $router.push({
                name: 'sveDiagnosticsRegisterCreate',
                params: { employee_id: id_selected_employee, is_edit: true },
              })
            "
          >
            <span
              >Agregar nuevo diagnóstico
              <img class="pl-1 mb-1" src="@/assets/images/icons/add.svg"
            /></span>
          </button>
        </b-col>
      </b-row>

      <data-table class="mt-3" :id="id_selected_employee" :diagnostics="diagnostics" :isLoaging="isLoaging" />

      <!-- PCL -->
      <div v-if="diagnostics.length > 0">
        <b-row class="mt-5 mb-5">
          <b-col cols="auto" class="mr-auto">
            <strong>PCLs</strong>
          </b-col>
          <b-col cols="auto">
            <button class="button-primary" @click.prevent="createPCL">
              <span
                >Agregar nuevo PCL
                <img class="pl-1 mb-1" src="@/assets/images/icons/add.svg"
              /></span>
            </button>
          </b-col>
        </b-row>
        <b-row class="mt-5 mb-5">
          <b-col cols="12" class="mb-4">
            <strong>Perdida de Capacidad Laboral</strong>
          </b-col>
          <b-col cols="12">
            <TableListPcl />
          </b-col>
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
  </div>
</template>

<script>
import {
  getDiagnostics,
} from "@/services/health-tracker/diagnostic/service";
import TableListPcl from "./components/pcl/TableListPcl.vue";

export default {
  name: "diagnosticsForm",
  components: {
    WorkerData: () =>
      import(
        "@/components/Modules/HealthTracker/V2/Common/WorkerData/WorkerData.vue"
      ),
    WorkerInformation: () =>
      import(
        "@/components/Modules/HealthTracker/V2/Common/WorkerInformation/WorkerInformation.vue"
      ),
    DataTable: () =>
      import(
        "@/components/Modules/HealthTracker/V2/DiagnosticLog/DataTable/DataTable.vue"
      ),
    TableListPcl,
  },
  data: () => ({
    id_selected_employee: 0,
    diagnostics: [],
    isLoaging: false,
  }),
  computed: {
    showInformation() {
      return this.id_selected_employee > 0;
    },
  },
  methods: {
    changedEmployee({ id }) {
      const me = this;
      me.id_selected_employee = id;
      me.$router.push({
        name: "sve",
        params: {
          category: "diagnostics-register",
          type: id ? id : null,
        },
      });
      me.loadDiagnostics();
    },
    createPCL() {
      const me = this;
      me.$router.push({
        name: "addNewPCL",
        params: { employee_id: me.id_selected_employee },
      });
    },
    async loadDiagnostics() {
      const me = this;
      me.isLoaging = true;
      me.diagnostics = [];
      try {
        const { data } = await getDiagnostics(me.id_selected_employee);
        me.diagnostics = data?.data;
      } catch (error) {
        console.log(error);
      } finally {
        me.isLoaging = false;
      }
    } 
  },
};
</script>

<style lang="scss" />
