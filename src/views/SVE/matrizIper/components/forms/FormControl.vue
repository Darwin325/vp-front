<template>
  <div>
    <div class="content-form-calification">
      <div class="header d-flex justify-content-between">
        Controles
        <div class="pr-3" id="tooltip-button-control" >
          <img src="@/assets/images/icons/icon-matriz-iper/icon-warning.png" alt="">
        </div>
      </div>
      <form class="mt-5" action="">
        <div class="row">
          <b-col cols="12" class="mb-5">
            <Textarea
              label="Fuente"
              name="source"
              :rows="'3'"
              :value="formData.source"
              @input="(event) => (formData.source = event.target.value)"
            />
          </b-col>
          <b-col cols="12" class="mb-5">
            <Textarea
              label="Medio"
              name="medium"
              :rows="'3'"
              :value="formData.medium"
              @input="(event) => (formData.medium = event.target.value)"
            />
          </b-col>
          <b-col cols="12" class="mb-5">
            <Textarea
              label="Persona"
              name="person"
              :rows="'3'"
              :value="formData.person"
              @input="(event) => (formData.person= event.target.value)"
            />
          </b-col>
        </div>
        <div class="d-flex justify-content-center mb-4">
          <button
            class="button_primary"
            type="submit"
          >
            <b-spinner />
            Guardar
          </button>
        </div>
      </form>
    </div>
    <b-tooltip
      target="tooltip-button-control"
      placement="left"
      custom-class="custom-tooltip-ht"
    >
    Los controles están definidos como todas aquellas acciones y/o decisiones tomadas en pro de la mejora de las condiciones de la actividad.
    </b-tooltip>
  </div>
</template>

<script>
import useInputs from "@/components/general/Inputs";
const { Input, Textarea, Select } = useInputs();
export default {
  components: {
    Input,
    Textarea,
    Select,
  },
  data() {
    return {
      formData: {
        source: "",
        medium: "",
        person: "",
      },
    };
  },
};
</script>

<style lang="css">
.content-form-calification {
  border: 1px solid #cfd8dc;
  padding: 12px;
  border-radius: 8px;
}
.content-form-calification .header {
  color: #37474f !important;
  font-size: 16px !important;
  font-weight: 700 !important;
  text-align: left !important;
  line-height: 40px;
  background-color: #ECEFF1 !important;
  padding-left: 10px;
}
</style>
