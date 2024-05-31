<template>
  <div class="row">
    <div class="col-md-12">
      <b-collapse
        id="filtroTablesSve"
        class="filtros p-4 position-relative"
        accordion="my-accordion"
        role="tabpanel"
      >
        <div>
          <div class="row col-12 mx-0 px-0">
            <div class="col-md-4">
              <Typography
                text="General"
                variant="CTA"
                color="#5d5fef"
                class="border-filters-title"
              />
              <div class="pt-2 space-y-4">
                <Select
                  label="Tipo de SVE"
                  name="type_sve"
                  :options="optionsSVE"
                  :value="valuesFilter.type_sve"
                  v-model="valuesFilter.type_sve"
                />
                <Select
                  label="Caracterización del GES"
                  name="caracterizacition_ges"
                  :options="options_C"
                  :value="valuesFilter.caracterizacition_ges"
                  v-model="valuesFilter.caracterizacition_ges"
                />
                <div class="">
                  <Input
                    label="Nombre del GES"
                    name="name_ges"
                    :value="valuesFilter.name_ges"
                    @input="
                      (event) => (valuesFilter.name_ges = event.target.value)
                    "
                  />
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <Typography
                text="Colaborador"
                variant="CTA"
                color="#5d5fef"
                class="border-filters-title"
              />
              <div class="pt-2">
                <div class="">
                  <Input
                    label="Nombre empleado o cédula"
                    name="names_cedula"
                    :value="valuesFilter.names_cedula"
                    @input="
                      (event) =>
                        (valuesFilter.names_cedula = event.target.value)
                    "
                  />
                </div>
              </div>
            </div>
            <div class="col-md-4">
              <Typography
                text="Rango de Fecha"
                variant="CTA"
                color="#5d5fef"
                class="border-filters-title"
              />
              <div class="pt-2 space-y-4">
                <Date
                  name="start_date"
                  label="Inicio"
                  v-model="valuesFilter.start_date"
                  :value="valuesFilter.start_date"
                  :max="valuesFilter.end_date"
                />
                <Date
                  name="end_date"
                  label="Fin"
                  v-model="valuesFilter.end_date"
                  :value="valuesFilter.end_date"
                  :min="valuesFilter.start_date"
                />
              </div>
            </div>
            <div class="col-md-12 mb-5">
              <div class="d-flex justify-content-end">
                <Button
                  variant="primary"
                  small
                  pill
                  class="mr-2"
                >
                  <span class="mr-2">Aplicar filtros</span>
                </Button>
                <Button
                  variant="danger"
                  small
                  pill
                  label="Limpiar filtros"
                />
              </div>
            </div>
          </div>
        </div>
      </b-collapse>
    </div>
  </div>
</template>

<script>
import Typography from "@/components/general/Typography";
import Button from "@/components/general/Button";
import useInputs from "@/components/general/Inputs";
const { Input, Select, Date } = useInputs();
export default {
  components: {
    Typography,
    Input,
    Select,
    Date,
    Button,
  },
  props: {
    optionsSVE: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      valuesFilter: {
        type_sve: null,
        caracterizacition_ges: null,
        name_ges: null,
        names_cedula: null,
        start_date: "",
        end_date: "",
      },
      options_C: [
        { id: "", name: "Realizar riesgo potencial" },
        { id: "Riesgo bajo", name: "Riesgo bajo" },
        { id: "Riesgo medio", name: "Riesgo medio" },
        { id: "Riesgo alto", name: "Riesgo alto" },
      ],
    };
  },
};
</script>

<style lang="scss" scoped></style>
