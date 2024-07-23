<template>
  <div>
    <b-row class="mb-5">
      <b-col cols="12">
        <b-card
          style="background: transparent !important"
          class="card-diagnostic"
        >
          <template #header>
            <strong class="mb-0">Detalle de la pérdida de capacidad laboral</strong>
          </template>
          <b-row>
            <b-col cols="6" class="">
              <Select
                label="Diagnósticos"
                name="type_loss"
                :options="[]"
                :value="formData.type_loss"
                v-model="formData.type_loss"
              />
            </b-col>
            <b-col cols="6" class="">
              <UploadFile
                title="Adjunta aquí el archivo soporte de perdida de capacidad laboral (PCL)"
                @uploadFile="uploadFile"
              />
            </b-col>
          </b-row>
          <b-row>
            <b-col cols="6" class="mb-4">
              <Input
                    label="Porcentaje PCL"
                    name="percentagePCL"
                    :type="'number'"
                    :value="formData.percentagePCL"
                    @input="
                      (event) =>
                        (formData.percentagePCL = event.target.value)
                    "
                  />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Date
                name="dateQualification"
                label="Fecha del documento de la PCL"
                v-model="formData.dateQualification"
                :value="formData.dateQualification"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Select
                label="Compensación"
                name="responsible"
                :options="[]"
                :value="formData.responsible"
                v-model="formData.responsible"
              />
            </b-col>
            <b-col cols="6" />
            <b-col cols="6" class="mb-4">
              <Select
                label="Ente responsable de la compensación"
                name="medicine"
                :options="optionsResponsible"
                :value="formData.medicine"
                v-model="formData.medicine"
              />
            </b-col>
            <b-col cols="6" />
          </b-row>
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>

<script>
const { Select, Date, Textarea, Input } = useInputs();
import useInputs from "@/components/general/Inputs";
import UploadFile from "./UploadFile";
export default {
  components: {
    Select,
    Date,
    Textarea,
    UploadFile,
    Input
  },
  data() {
    return {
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
        percentagePCL: "",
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
