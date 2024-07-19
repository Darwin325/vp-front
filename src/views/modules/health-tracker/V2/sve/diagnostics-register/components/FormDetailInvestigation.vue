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
          <b-row class="w-50">
            <b-col cols="12" class="mb-4">
              <Select
                label="¿Enfermedad Investigada?"
                name="sick"
                :options="optionsSick"
                :value="formData.sick"
                v-model="formData.sick"
              />
            </b-col>
            <b-col cols="12" class="mb-4">
              <Select
                label="Notificación a la EPS"
                name="notification"
                :options="optionsNotification"
                :value="formData.notification"
                v-model="formData.notification"
              />
            </b-col>
            <b-col cols="12" class="mb-4">
              <Textarea
                label="Observaciones de la investigación"
                name="observationInvestiogation"
                :rows="'3'"
                :value="formData.observationInvestiogation"
                @input="
                  (event) =>
                    (formData.observationInvestiogation = event.target.value)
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
import useInputs from "@/components/general/Inputs";
const { Select, Textarea } = useInputs();
export default {
  components: {
    Select,
    Textarea,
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
        sick: null,
        notification: null,
        observationInvestiogation: null,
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
  background: #f5f5f5 !important;
}
</style>
