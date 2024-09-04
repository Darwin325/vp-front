<template>
  <div class="row">
    <div class="col-md-12">
      <div class="filter-component">
        <div class="row col-12 mx-0 px-0">
          <div class="col-md-3 mb-4">
            <Typography
              text="Fecha"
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
          <div class="col-md-3 mb-4">
            <Typography
              text="Área"
              variant="CTA"
              color="#5d5fef"
              class="border-filters-title"
            />
            <div class="pt-2 space-y-4">
              <Select
                label="Área"
                name="area"
                :options="[]"
                :value="valuesFilter.area"
                v-model="valuesFilter.area"
              />
            </div>
          </div>
          <div class="col-md-3 mb-4">
            <Typography
              text="Ubicación"
              variant="CTA"
              color="#5d5fef"
              class="border-filters-title"
            />
            <div class="pt-2 space-y-4">
              <Select
                label="Ubicación"
                name="site"
                :options="[]"
                :value="valuesFilter.site"
                v-model="valuesFilter.site"
              />
            </div>
          </div>
          <div class="col-md-3">
            <Typography
              text="Empleado"
              variant="CTA"
              color="#5d5fef"
              class="border-filters-title"
            />
            <div class="pt-2 space-y-4">
              <Select
                label="Sharp ID o N° Cédula"
                name="employee"
                :options="[]"
                :value="valuesFilter.employee"
                v-model="valuesFilter.employee"
              />
            </div>
          </div>
          <div class="col-md-3 mb-4">
            <Typography
              text="Tipo de SVE"
              variant="CTA"
              color="#5d5fef"
              class="border-filters-title"
            />
            <div class="pt-2 space-y-4">
              <Select
                label="Tipo de SVE"
                name="site"
                :options="optionsSVE"
                :value="valuesFilter.type_sve"
                v-model="valuesFilter.type_sve"
              />
            </div>
          </div>
          <div class="col-md-12 mb-5" v-if="isDisabled">
            <div class="d-flex justify-content-end">
              <Button
                small
                pill
                class="mr-2 search"
                :disabled="loading"
                @click.prevent="submitFilter"
              >
                <span class="mr-2">Aplicar filtros</span>
                <b-spinner v-if="loading" />
              </Button>
              <Button
                small
                pill
                class="clear"
                @click.prevent="clearFilter"
                :disabled="loading || !isDisabled"
              >
                Limpiar filtros
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Typography from "@/components/general/Typography";
import useInputs from "@/components/general/Inputs";
const { Select, Date } = useInputs();
  export default {
    components: {
      Typography,
      Select,
      Date,
      // Button,
    },
    props: {
      loading: {
        type: Boolean,
        default: false
      },
      optionsSVE: {
        type: Array,
        default: () => [],
      }
    },
    data() {
      return {
        valuesFilter: {
          type_sve: null,
          site: null,
          area: null,
          employee: null,
          start_date: "",
          end_date: "",
        },
      }
    },
    computed: {
      isDisabled() {
        const me = this;
        return Object.values(me.valuesFilter).some(
          (filter) => filter !== null && filter !== ""
        );
      },
    },
    methods: {
    clearFilter() {
      const me = this;
      me.valuesFilter = {
        type_sve: null,
        site: null,
        area: null,
        employee: null,
        start_date: "",
        end_date: "",
      }
      me.$emit("submitFilter", null);
    },
    submitFilter() {
      const me = this;
      const searchValue = {
        ...(me.valuesFilter.start_date && {start_date: me.valuesFilter.start_date }),
        ...(me.valuesFilter.end_date && {end_date: me.valuesFilter.end_date }),
        ...(me.valuesFilter.employee && {employee: me.valuesFilter.employee }),
        ...(me.valuesFilter.area && {area: me.valuesFilter.area }),
        ...(me.valuesFilter.type_sve && {type_sve: me.valuesFilter.type_sve.id }),
        ...(me.valuesFilter.site && {site: me.valuesFilter.site.id }),
      }
      me.$emit("submitFilter", searchValue);
    },
  }
  }
</script>

<style lang="scss" scoped>
.filter-component {
  box-shadow: 0 0rem 0.5rem rgba(0, 0, 0, 0.175);
  border-radius: 12px;
  padding: 15px;
  .search{
    background-color: #5d5fef;
    border-color: #5d5fef;
    padding: 5px 10px;
    height: auto;
    border-radius: 8px;
    color:white;
    border: none;
  }
  .clear {
    background-color: #DA1414;
    border-color: #DA1414;
    padding: 5px 10px;
    height: auto;
    border-radius: 8px;
    color:white;
    border: none;
  }
}
</style>