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
      <FormDetailInvestigation
        @changeForm="changeForm"
        v-if="isDetailInvestigation"
      />
      <FormDetailAnalysis @changeForm="changeForm" :entities="entities" />

      <hr class="hr-form-ipt" />
      <b-row class="mt-5" v-if="isValidation">
        <b-col cols="12">
          <b-alert show variant="danger" class="alert-danger-form-ipt">
            <div class="d-flex align-items-center">
              <div class="mr-3">
                <img
                  src="@/assets/images/icons/icon-danger.svg"
                  alt=""
                  width="28px"
                  height="28px"
                />
              </div>
              <p
                style="
                  font-size: 16px;
                  color: #ac0000;
                  margin-bottom: 0;
                  font-weight: 400;
                "
              >
                Para guardar un diagnóstico es necesario llenar los campos y
                documentos requeridos *.
              </p>
            </div>
          </b-alert>
        </b-col>
      </b-row>

      <div class="mt-5 d-flex justify-content-end mb-5">
        <button
          class="button_primary"
          @click.prevent="saveDiagnostic"
          :disabled="isValidation || isBusy"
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
import {
  getInfoSelect,
  saveDiagnostic,
} from "@/services/health-tracker/diagnostic/service";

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
      risk: null,
      laterality: null,
      claim_type: null,
      classification_date: "",
      structuring_date: "",
      responsible_entity: null,
      medical_improvement: null,
      classification_status: null,
      classification_observations: null,
      medical_improvement_file: null,
      is_it_investigated: null,
      eps_notification: null,
      observation: null,
      investigation_file: null,
      furel_file: null,
      ministry_notification_file: null,
      eps_notification_file: null,
      applicant: null,
      start_date: "",
      request_date: "",
      delivery_date: "",
      work_analysis_file: null,
      apt_documentation_file: null,
      apt_request_file: null,
    },
    isBusy: false,
    entities: [],
    isDetailInvestigation: false,
  }),
  computed: {
    employeeId() {
      return parseInt(this.$route.params.employee_id || "0");
    },
    isValidation() {
      const me = this;
      let isValidation = true;
      if (me.formData.is_it_investigated === "1") {
        isValidation =
          me.formData.investigation_file == null ||
          me.formData.furel_file == null ||
          me.formData.ministry_notification_file == null
            ? true
            : false;
      }
      if (me.formData.eps_notification === "1") {
        isValidation = me.formData.eps_notification_file == null ? true : false;
      }

      isValidation =
        me.formData.diagnostic?.id &&
        me.formData.risk?.id &&
        me.formData.laterality?.id
          ? false
          : true;

      return isValidation;
    },
  },
  methods: {
    changeForm(formData) {
      const me = this;
      me.formData = {
        ...me.formData,
        ...formData,
      };
      me.isDetailInvestigation =
        me.formData.claim_type?.id === 1 || me.formData.claim_type?.id === 3;
    },
    async saveDiagnostic() {
      const me = this;
      me.isBusy = true;
      const formData = me.parseData();
      try {
        await saveDiagnostic(formData);
        me.$router.push({
          name: "sve",
          params: {
            category: "diagnostics-register",
            type: me.employeeId,
          },
        });
      } catch (error) {
        console.log(error);
      } finally {
        me.isBusy = false;
      }
    },
    parseData() {
      const me = this;
      const formData = new FormData();
      formData.append("employee", me.employeeId);
      formData.append("diagnostic", me.formData.diagnostic?.id || null);
      formData.append("risk", me.formData.risk?.id || null);
      formData.append("laterality", me.formData.laterality?.id || null);
      me.formData.claim_type !== null &&
        formData.append("claim_type", me.formData.claim_type?.id || null);
      me.formData.classification_date !== "" &&
        formData.append("classification_date", me.formData.classification_date);
      me.formData.structuring_date !== "" &&
        formData.append("structuring_date", me.formData.structuring_date);
      me.formData.responsible_entity !== null &&
        formData.append(
          "responsible_entity",
          me.formData.responsible_entity?.id || null
        );
      me.formData.medical_improvement !== null &&
        formData.append(
          "medical_improvement",
          me.formData.medical_improvement?.id || null
        );
      me.formData.classification_status !== null &&
        formData.append(
          "classification_status",
          me.formData.classification_status?.id || null
        );
      me.formData.classification_observations !== null &&
        formData.append(
          "classification_observations",
          me.formData.classification_observations
        );
      me.formData.medical_improvement_file !== null &&
        formData.append(
          "medical_improvement_file",
          me.formData.medical_improvement_file
        );
      me.formData.is_it_investigated !== null &&
        formData.append(
          "is_it_investigated",
          me.formData.is_it_investigated?.id || null
        );
      me.formData.eps_notification !== null &&
        formData.append(
          "eps_notification",
          me.formData.eps_notification?.id || null
        );
      me.formData.observation !== null &&
        formData.append("observation", me.formData.observation);
      me.formData.investigation_file !== null &&
        formData.append("investigation_file", me.formData.investigation_file);
      me.formData.furel_file !== null &&
        formData.append("furel_file", me.formData.furel_file);
      me.formData.ministry_notification_file !== null &&
        formData.append(
          "ministry_notification_file",
          me.formData.ministry_notification_file
        );
      me.formData.eps_notification_file !== null &&
        formData.append(
          "eps_notification_file",
          me.formData.eps_notification_file
        );
      me.formData.applicant !== null &&
        formData.append("applicant", me.formData.applicant?.id || null);
      me.formData.start_date !== "" &&
        formData.append("start_date", me.formData.start_date);
      me.formData.request_date !== "" &&
        formData.append("request_date", me.formData.request_date);
      me.formData.delivery_date !== "" &&
        formData.append("delivery_date", me.formData.delivery_date);
        me.formData.work_analysis_file !== null &&
        formData.append("work_analysis_file", me.formData.work_analysis_file);
      me.formData.apt_documentation_file !== null && formData.append(
        "apt_documentation_file",
        me.formData.apt_documentation_file
      );
      me.formData.apt_request_file !== null &&
        formData.append("apt_request_file", me.formData.apt_request_file);

      return formData;
    },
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
.alert-danger-form-ipt {
  border: 1px solid #ac0000 !important;
  border-radius: 4px !important;
  background-color: #ffdfdf !important;
  margin-bottom: 40px;
}
.hr-form-ipt {
  border-bottom: 1px solid #c9caff !important;
  margin: 16px 0 !important;
}
</style>
