<template>
  <div>
    <b-row class="mb-5">
      <b-col cols="12">
        <b-card class="card-diagnostic">
          <template #header>
            <strong class="mb-0">
              Detalle del análisis del puesto de trabajo (APT)</strong
            >
          </template>
          <b-row class="w-50">
            <b-col cols="12" class="mb-4">
              <Date
                name="dateRealization"
                label="Fecha de realización"
                v-model="formData.dateRealization"
                :value="formData.dateRealization"
              />
            </b-col>
            <b-col cols="12" class="mb-4">
              <Date
                name="dateSolicitud"
                label="Fecha de solicitud"
                v-model="formData.dateSolicitud"
                :value="formData.dateSolicitud"
              />
            </b-col>
            <b-col cols="12" class="mb-4">
              <Date
                name="dateDocument"
                label="Fecha de entrega de documentos de APT"
                v-model="formData.dateDocument"
                :value="formData.dateDocument"
              />
            </b-col>
            <b-col cols="12" class="mb-4">
              <Select
                label="Solicitantes"
                name="applicants"
                :options="optionsApplicants"
                :value="formData.applicants"
                v-model="formData.applicants"
              />
            </b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import useInputs from "@/components/general/Inputs";
const { Select, Date } = useInputs();
export default {
  components: {
    Select,
    Date,
  },
  data() {
    return {
      optionsApplicants: [
        {
          id: "1",
          name: "EPS"
        },
        {
          id: "2",
          name: "ARL"
        },
        {
          id: "3",
          name: "Junta regional de calificación de invalidez"
        },
        {
          id: "4",
          name: "Junta nacional de calificación de invalidez"
        },
        {
          id: "5",
          name: "Fondo de pensiones"
        }
      ],
      formData: {
        applicants: null,
        dateRealization: "",
        dateSolicitud: "",
        dateDocument: "",
      },
    };
  },
  watch: {
    formData: {
      handler() {
        this.$emit("changeForm", this.formData);
      },
      deep: true,
    },
  },
};
</script>

<style lang="css">
.card-diagnostic .card-header {
  background: #F5F5F5 !important;
}
</style>
