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
          <b-row class="">
            <b-col cols="6" class="mb-4">
              <Date
                name="start_date"
                label="Fecha de realización"
                v-model="formData.start_date"
                :value="formData.start_date"
              />
            </b-col>
            <b-col cols="6" class="">
              <UploadFile
                title="Adjunta aquí el archivo análisis del puesto de trabajo"
                @uploadFile="uploadFile1"
              />
            </b-col>
            <b-col cols="6" class="mb-4">
              <Date
                name="request_date"
                label="Fecha de solicitud"
                v-model="formData.request_date"
                :value="formData.request_date"
              />
            </b-col>
            <b-col cols="6" class="">
              <UploadFile
                title="Adjunta aquí el archivo de solicitud de APT"
                @uploadFile="uploadFile2"
              />
            </b-col>
            <b-col cols="6" class="mb-4">
              <Date
                name="delivery_date"
                label="Fecha de entrega de documentos de APT"
                v-model="formData.delivery_date"
                :value="formData.delivery_date"
              />
            </b-col>
            <b-col cols="6" class="">
              <UploadFile
                title="Adjunta aquí el archivo de documentación de APT"
                @uploadFile="uploadFile3"
              />
            </b-col>
            <b-col cols="6" class="mb-4">
              <Select
                label="Solicitantes"
                name="applicant"
                :options="entities"
                :value="formData.applicant"
                v-model="formData.applicant"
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
import UploadFile from "./UploadFile";

const { Select, Date } = useInputs();
export default {
  components: {
    Select,
    Date,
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
      formData: {
        applicant: null,
        start_date: "",
        request_date: "",
        delivery_date: "",
        work_analysis_file: null,
        apt_documentation_file: null,
        apt_request_file: null,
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
    uploadFile1(file) {
      const me = this;
      me.formData.work_analysis_file = file;
    },
    uploadFile2(file) {
      const me = this;
      me.formData.apt_request_file = file;
    },
    uploadFile3(file) {
      const me = this;
      me.formData.apt_documentation_file = file;
    },
  },
};
</script>

<style lang="css">
.card-diagnostic .card-header {
  background: #f5f5f5 !important;
}
</style>
