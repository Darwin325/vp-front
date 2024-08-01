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
                name="claim_type"
                :options="optionsTypeLoss"
                :value="formData.claim_type"
                v-model="formData.claim_type"
                :required="true"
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
              <Date
                name="classification_date"
                label="Fecha calificación"
                v-model="formData.classification_date"
                :value="formData.classification_date"
                :required="true"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Date
                name="structuring_date"
                label="Fecha estructuración"
                v-model="formData.structuring_date"
                :value="formData.structuring_date"
                :required="true"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Select
                label="Ente Responsable"
                name="responsible_entity"
                :options="entities"
                :value="formData.responsible_entity"
                v-model="formData.responsible_entity"
                :required="true"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Select
                label="Mejoria médicina máxima"
                name="medical_improvement"
                :options="optionsMedicine"
                :value="formData.medical_improvement"
                v-model="formData.medical_improvement"
                :required="true"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Select
                label="Estado"
                name="classification_status"
                :options="optionsStatus"
                :value="formData.classification_status"
                v-model="formData.classification_status"
                :required="true"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Textarea
                label="Observaciones de la calificación"
                name="classification_observations"
                :rows="'3'"
                :value="formData.classification_observations"
                :required="true"
                @input="
                  (event) =>
                    (formData.classification_observations = event.target.value)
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
    },
  },
  data() {
    return {
      optionsTypeLoss: [],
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
        claim_type: null,
        classification_date: "",
        structuring_date: "",
        responsible_entity: null,
        medical_improvement: null,
        classification_status: null,
        classification_observations: null,
        medical_improvement_file: null,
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
      me.formData.medical_improvement_file = file;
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
