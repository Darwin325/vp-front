<template>
  <div>
    <b-row class="mb-5">
      <b-col cols="12">
        <b-card
          style="background: transparent !important"
          class="card-diagnostic"
        >
          <template #header>
            <strong class="mb-0">Detalle de la investigación</strong>
          </template>
          <b-row>
            <b-col cols="6" class="mb-4">
              <Select
                label="¿Enfermedad Investigada?"
                name="is_it_investigated"
                :options="optionsSick"
                :value="formData.is_it_investigated"
                v-model="formData.is_it_investigated"
                @onSelect="onSelectInvestigated"
              />
            </b-col>
            <b-col cols="6" class="mb-4">
              <UploadFile
                title="Adjunta aquí el archivo de la investigación *"
                @uploadFile="uploadFile1"
                v-if="isInvestigated"
              />
            </b-col>
            <b-col cols="6" class="mb-4">
              <Select
                label="Notificación a la EPS"
                name="eps_notification  "
                :options="optionsNotification"
                :value="formData.eps_notification"
                v-model="formData.eps_notification"
                @onSelect="onSelectNotification"
                v-if="isInvestigated"
              />
            </b-col>
            <b-col cols="6" class="mb-4">
              <UploadFile
                title="Adjunta aquí el archivo formato unico de enfermedad laboral (FUREL) *"
                @uploadFile="uploadFile2"
                v-if="isInvestigated"
              />
            </b-col>
            <b-col cols="6" class="mb-4">
              <Textarea
                label="Observaciones de la investigación"
                name="observation"
                :rows="'3'"
                :value="formData.observation"
                @input="(event) => (formData.observation = event.target.value)"
                v-if="isInvestigated"
              />
            </b-col>
            <b-col cols="6">
              <b-row>
                <b-col cols="12" class="mb-4">
                  <UploadFile
                    title="Adjunta aquí el archivo notificación al ministerio *"
                    @uploadFile="uploadFile3"
                    v-if="isInvestigated"
                  />
                </b-col>
                <b-col cols="12" class="">
                  <UploadFile
                    title="Adjunta el archivo notificación a la EPS *"
                    @uploadFile="uploadFile4"
                    v-if="isNotification"
                  />
                </b-col>
              </b-row>
            </b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>
  </div>
</template>

<script>
import UploadFile from "./UploadFile";
import useInputs from "@/components/general/Inputs";
const { Select, Textarea } = useInputs();
export default {
  components: {
    Select,
    Textarea,
    UploadFile,
  },
  data() {
    return {
      optionsSick: [
        {
          id: "1",
          name: "Si",
        },
        {
          id: "2",
          name: "No",
        },
      ],
      optionsNotification: [
        {
          id: "1",
          name: "Si",
        },
        {
          id: "2",
          name: "No",
        },
      ],
      formData: {
        is_it_investigated: null,
        eps_notification: null,
        observation: null,
        investigation_file: null,
        furel_file: null,
        ministry_notification_file: null,
        eps_notification_file: null,
      },
      isInvestigated: false,
      isNotification: false,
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
      me.formData.investigation_file = file;
    },
    uploadFile2(file) {
      const me = this;
      me.formData.furel_file = file;
    },
    uploadFile3(file) {
      const me = this;
      me.formData.ministry_notification_file = file;
    },
    uploadFile4(file) {
      const me = this;
      me.formData.eps_notification_file = file;
    },
    onSelectNotification(value) {
      const me = this;
      me.isNotification = value?.id === "1";
      if(me.isNotification) me.formData.eps_notification_file = null;
    },
    onSelectInvestigated(value) {
      const me = this;
      me.isInvestigated = value?.id === "1";
      if (!me.isInvestigated) {
        me.isNotification = false;
        me.formData.eps_notification = null;
        me.formData.observation = null;
        me.formData.investigation_file = null;
        me.formData.furel_file = null;
        me.formData.ministry_notification_file = null;
        me.formData.eps_notification_file = null;
        me.$emit("changeForm", me.formData);
      }
    },
  },
};
</script>

<style lang="css">
.card-diagnostic .card-header {
  background: #f5f5f5 !important;
}
</style>
