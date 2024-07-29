<template>
  <layout headerTitle="Sistema de vigilancia epidemiológico">
    <template #container>
      <b-row class="pt-4 pb-5">
        <b-col cols="12">
          <img
            alt="group"
            :src="require('@/assets/modules/health-tracker/icon/group.svg')"
          />
          <strong class="pl-2"
            >Nuevo diagnóstico - Detalle de la enfermedad</strong
          >
        </b-col>
      </b-row>

      <b-row class="mb-5">
        <b-col cols="12">
          <strong>Datos del trabajador</strong>
          <worker-information :id="employeeId" />
        </b-col>
      </b-row>

      <!-- opciones -->
      <FormCharacterization @changeForm="changeForm" />
      <FormDetailQualification @changeForm="changeForm" :entities="entities" />
      <FormDetailInvestigation @changeForm="changeForm" />
      <FormDetailAnalysis @changeForm="changeForm" :entities="entities" />

      <div class="mt-5 d-flex justify-content-end mb-5">
        <button
          class="button_primary"
          @click.prevent="saveDiagnostic"
          :disabled="isBusy"
        >
          Registrar diagnóstico
          <b-spinner v-if="isBusy" />
        </button>
      </div>
    </template>
  </layout>
</template>

<script>
import FormCharacterization from "./components/FormCharacterization.vue";
import FormDetailQualification from "./components/FormDetailQualification.vue";
import FormDetailInvestigation from "./components/FormDetailInvestigation.vue";
import FormDetailAnalysis from "./components/FormDetailAnalysis.vue";
import { getInfoSelect } from "@/services/health-tracker/diagnostic/service";

export default {
  name: "create",
  components: {
    layout: () => import("@/layouts/modules/health-tracker/v2/app.vue"),
    WorkerInformation: () =>
      import(
        "@/components/Modules/HealthTracker/V2/Common/WorkerInformation/WorkerInformation.vue"
      ),
    FormCharacterization,
    FormDetailQualification,
    FormDetailInvestigation,
    FormDetailAnalysis,
  },
  data: () => ({
    is_active_class: 0,
    formData: {
      group_diagnostic: null,
      diagnostic: null,
      type_sve: null,
      lateralidad: null,
      type_loss: null,
      origin: null,
      dateQualification: "",
      dateStructure: "",
      responsible: null,
      medicine: null,
      status: null,
      observationQualification: null,
      sick: null,
      notification: null,
      observationInvestiogation: null,
      applicants: null,
      dateRealization: "",
      dateSolicitud: "",
      dateDocument: "",
    },
    isBusy: false,
    entities: [],
  }),
  computed: {
    employeeId() {
      return parseInt(this.$route.params.employee_id || "0");
    },
  },
  methods: {
    changeForm(formData) {
      const me = this;
      me.formData = {
        ...me.formData,
        ...formData,
      };
      console.log(me.formData);
    },
    saveDiagnostic() {},
    async loadEntities() {
      const me = this;
      me.entities = [];
      try {
        const { data } = await getInfoSelect("responsible_entity");
        data?.forEach((x) => {
          me.entities.push({
            id: x.id,
            name: x.info,
          });
        });
      } catch (error) {
        console.log(error);
      }
    },
  },
  beforeMount() {
    const me = this;
    me.loadEntities();
    if (me.employeeId < 1)
      return me.$router.push({ name: "errorPage", params: { code: 400 } });
  },
};
</script>

<style lang="scss">
#tabs-diagnostic-log {
  .nav-tabs {
    border: 1px solid #5d5fef !important;
    width: fit-content;
    padding: 2px;
    border-radius: 50px;

    a {
      color: rgb(84, 110, 122) !important;
      //padding: 5px 15px;
      margin: 0;
      padding: 8px 16px !important;
    }

    a.active {
      background: #5d5fef;
      border-radius: 50px;
      color: #ffffff !important;
      border-bottom: solid 3px;
      border-color: #7a7cff;
      padding: 8px 16px !important;
    }

    a:hover {
      text-decoration: none;
      border: none;
      padding: 8px 16px !important;
    }
  }
}
</style>
