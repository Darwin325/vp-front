<template>
  <div class="card-form-section">
    <b-row>
      <b-col cols="12" class="mb-4">
        <p class="">
          <img src="@/assets/images/icons/icon-form.svg" alt="">
          Por favor diligencia los siguientes datos:
        </p>
      </b-col>
      <b-col cols="12" class="mb-5">
        <Input
          label="Nombre del inspector"
          name="name"
          :value="formData.name"
          @input="(event) => (formData.name = event.target.value)"
        />
      </b-col>
      <b-col cols="12" class="mb-5">
        <Input
          label="Lista de herramientas utilizadas para la tarea"
          name="list_tools"
          :value="formData.list_tools"
          @input="(event) => (formData.list_tools = event.target.value)"
        />
      </b-col>
      <b-col cols="12" class="mb-5">
        <Input
          label="Lista de materiales utilizados para la tarea"
          name="list_materials"
          :value="formData.list_materials"
          @input="(event) => (formData.list_materials = event.target.value)"
        />
      </b-col>
    </b-row>
  </div>
</template>

<script>
import useInputs from "@/components/general/Inputs";
const { Input } = useInputs();
export default {
  components: {
    Input,
  },
  data() {
    return {
      formData: {
        name: "",
        list_tools: "",
        list_materials: "",
      },
    };
  },
};
</script>

<style lang="scss"></style>
