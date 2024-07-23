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
                name="dateRealization"
                label="Fecha de realización"
                v-model="formData.dateRealization"
                :value="formData.dateRealization"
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
                name="dateSolicitud"
                label="Fecha de solicitud"
                v-model="formData.dateSolicitud"
                :value="formData.dateSolicitud"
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
                name="dateDocument"
                label="Fecha de entrega de documentos de APT"
                v-model="formData.dateDocument"
                :value="formData.dateDocument"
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
import UploadFile from "./UploadFile";

const { Select, Date } = useInputs();
export default {
  components: {
    Select,
    Date,
    UploadFile,
  },
  data() {
    return {
      optionsApplicants: [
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
      formData: {
        applicants: null,
        dateRealization: "",
        dateSolicitud: "",
        dateDocument: "",
        file1: null,
        file2: null,
        file3: null,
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
      me.formData.file1 = file;
    },
    uploadFile2(file) {
      const me = this;
      me.formData.file2 = file;
    },
    uploadFile3(file) {
      const me = this;
      me.formData.file3 = file;
    },
  },
};
</script>

<style lang="css">
.card-diagnostic .card-header {
  background: #f5f5f5 !important;
}
</style>
