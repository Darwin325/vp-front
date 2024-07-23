<template>
  <div>
    <b-row class="mb-5">
      <b-col cols="12">
        <b-card
          style="background: transparent !important"
          class="card-diagnostic"
        >
          <template #header>
            <strong class="mb-0">Detalle de la calificación</strong>
          </template>
          <b-row>
            <b-col cols="6" class="">
              <Select
                label="Tipo de siniestro"
                name="type_loss"
                :options="optionsTypeLoss"
                :value="formData.type_loss"
                v-model="formData.type_loss"
              />
            </b-col>
            <b-col cols="6" class="">
              <UploadFile
                title="Adjunta el archivo de mejoria médica máxima"
                @uploadFile="uploadFile"
              />
            </b-col>
          </b-row>
          <b-row>
            <b-col cols="6" class="mb-4">
              <Select
                label="Origen"
                name="origin"
                :options="optionsOrigin"
                :value="formData.origin"
                v-model="formData.origin"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Date
                name="dateQualification"
                label="Fecha calificación"
                v-model="formData.dateQualification"
                :value="formData.dateQualification"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Date
                name="dateStructure"
                label="Fecha estructuración"
                v-model="formData.dateStructure"
                :value="formData.dateStructure"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Select
                label="Ente Responsable"
                name="responsible"
                :options="optionsResponsible"
                :value="formData.responsible"
                v-model="formData.responsible"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Select
                label="Mejoria médicina máxima"
                name="medicine"
                :options="optionsMedicine"
                :value="formData.medicine"
                v-model="formData.medicine"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Select
                label="Estado"
                name="status"
                :options="optionsStatus"
                :value="formData.status"
                v-model="formData.status"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Textarea
                label="Observaciones de la calificación"
                name="observationQualification"
                :rows="'3'"
                :value="formData.observationQualification"
                @input="
                  (event) =>
                    (formData.observationQualification = event.target.value)
                "
              />
            </b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>

<script>
const { Select, Date, Textarea } = useInputs();
import useInputs from "@/components/general/Inputs";
import UploadFile from "./UploadFile";
export default {
  components: {
    Select,
    Date,
    Textarea,
    UploadFile,
  },
  data() {
    return {
      optionsTypeLoss: [
        {
          id: "1",
          name: "Enfermedad",
        },
        {
          id: "2",
          name: "Accidente",
        },
      ],
      optionsOrigin: [
        {
          id: "1",
          name: "Común",
        },
        {
          id: "2",
          name: "Laboral",
        },
      ],
      optionsResponsible: [
        {
          id: "1",
          name: "EPS",
        },
        {
          id: "2",
          name: "ARL",
        },
        {
          id: "3",
          name: "Junta regional de calificación de invalidez",
        },
        {
          id: "4",
          name: "Junta nacional de calificación de invalidez",
        },
        {
          id: "5",
          name: "Fondo de pensiones",
        },
      ],
      optionsMedicine: [
        {
          id: "1",
          name: "Si",
        },
        {
          id: "2",
          name: "No",
        },
      ],
      optionsStatus: [
        {
          id: "1",
          name: "Calificada / En firme",
        },
        {
          id: "2",
          name: "Controversia",
        },
        {
          id: "3",
          name: "En estudio",
        },
      ],
      formData: {
        type_loss: null,
        origin: null,
        dateQualification: "",
        dateStructure: "",
        responsible: null,
        medicine: null,
        status: null,
        observationQualification: null,
        file: null,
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
  methods: {
    uploadFile(file) {
      const me = this;
      me.formData.file = file;
    },
  },
};
</script>

<style lang="css">
.card-diagnostic .card-header {
  background: #f5f5f5 !important;
}
</style>
