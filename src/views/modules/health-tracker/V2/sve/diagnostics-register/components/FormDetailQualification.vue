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
                :options="entities"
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
import { getInfoSelect } from "@/services/health-tracker/diagnostic/service";
export default {
  components: {
    Select,
    Date,
    Textarea,
    UploadFile,
  },
  props: {
    entities: {
      type: Array,
      default: () => [],
    }
  },
  data() {
    return {
      optionsTypeLoss: [],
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
      optionsStatus: [],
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
    async loadLoss() {
      const me = this;
      me.optionsTypeLoss = [];
      try {
        const { data } = await getInfoSelect("claim");
        data?.forEach((x) => {
          me.optionsTypeLoss.push({
            id: x.id,
            name: x.info,
          });
        });
      } catch (error) {
        console.log(error);
      }
    },
    async loadStatus() {
      const me = this;
      me.optionsStatus = [];
      try {
        const { data } = await getInfoSelect("classification_status");
        data?.forEach((x) => {
          me.optionsStatus.push({
            id: x.id,
            name: x.info,
          });
        });
      } catch (error) {
        console.log(error);
      }
    },
  },
  mounted() {
    const me = this;
    me.loadLoss();
    me.loadStatus();
  },
};
</script>

<style lang="css">
.card-diagnostic .card-header {
  background: #f5f5f5 !important;
}
</style>
