<template>
  <b-row class="mb-5">
    <b-col cols="12">
      <b-card style="background: transparent !important" class="card-litigio">
        <template #header>
          <strong class="mb-0">Datos del litigio</strong>
        </template>
        <b-overlay :show="loading" rounded="sm">
          <template #overlay>
            <OverlayButton clase="overlay-md"> </OverlayButton>
          </template>
          <b-row>
            <b-col cols="4" class="mb-4">
              <Input
                label="No. Radicado"
                name="percentage"
                :value="record?.percentage"
                :disabled="true"
              />
            </b-col>
            <b-col cols="4" class="mb-4">
              <Input
                label="Nombre del Demandante"
                name="percentage"
                :value="record?.percentage"
                :disabled="true"
              />
            </b-col>
            <b-col cols="4" class="mb-4">
              <Input
                label="Tipo de proceso"
                name="percentage"
                :value="record?.percentage"
                :disabled="true"
              />
            </b-col>
            <b-col cols="4" class="mb-4">
              <Input
                label="Ciudad"
                name="percentage"
                :value="record?.percentage"
                :disabled="true"
              />
            </b-col>
            <b-col cols="4" class="mb-4">
              <Input
                label="Última actualización"
                name="percentage"
                :value="record?.percentage"
                :disabled="true"
              />
            </b-col>
            <b-col cols="4" class="mb-4">
              <Input
                label="Riesgo"
                name="percentage"
                :value="record?.percentage"
                :disabled="true"
              />
            </b-col>
            <b-col cols="4" class="mb-4">
              <Input
                label="Estado"
                name="percentage"
                :value="record?.percentage"
                :disabled="true"
              />
            </b-col>

            <b-col cols="4" class="mb-4">
              <Input
                label="Predicción"
                name="percentage"
                :value="record?.percentage"
                :disabled="true"
              />
            </b-col>
          </b-row>
        </b-overlay>
      </b-card>
    </b-col>
  </b-row>
</template>

<script>
import OverlayButton from "@/components/core/overlay/overlay-button.vue";
import useInputs from "@/components/general/Inputs";
const { Input } = useInputs();
export default {
  props: {
    record: {
      type: Object,
      default: null,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  components: {
    Input,
    OverlayButton,
  },
};
</script>
<style lang="css">
.card-litigio .card-header {
  background: #f5f5f5 !important;
}
</style>
