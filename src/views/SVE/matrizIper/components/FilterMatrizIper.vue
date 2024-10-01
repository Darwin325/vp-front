<template>
  <div class="row">
    <div class="col-md-12">
      <div class="filter-component">
        <div class="row col-12 mx-0 px-0">
          <div class="col-md-3 mb-4">
            <Typography
              text="Área"
              variant="CTA"
              color="#5d5fef"
              class="border-filters-title"
            />
            <div class="pt-2 space-y-4">
              <SelectSearch
                label=""
                name="name"
                :options="areas"
                :value="valuesFilter.area"
                :required="false"
                :loading="loadingArea"
                :disabled="false"
                :placeholder="'Elige un área'"
                @input="(value) => selectedArea(value)"
              />
            </div>
          </div>
          <div class="col-md-3 mb-4" v-if="valuesFilter.area">
            <Typography
              text="Cargo"
              variant="CTA"
              color="#5d5fef"
              class="border-filters-title"
            />
            <div class="pt-2 space-y-4">
              <SelectSearch
                label=""
                name="name"
                :options="positions"
                :value="valuesFilter.position"
                :required="false"
                :loading="loadingPosition"
                :disabled="false"
                :placeholder="'Elige un cargo'"
                @input="(value) => (valuesFilter.position = value)"
                @search="(value) => searchPosition(value)"
              />
            </div>
          </div>
          <div class="col-md-3 mb-4" v-if="valuesFilter.position">
            <Typography
              text="Estado"
              variant="CTA"
              color="#5d5fef"
              class="border-filters-title"
            />
            <div class="pt-2 space-y-4">
              <SelectSearch
                label=""
                name="name"
                :options="typesStatus"
                :value="valuesFilter.status"
                :required="false"
                :loading="false"
                :disabled="false"
                :placeholder="'Elige un estado'"
                @input="(value) => (valuesFilter.status = value)"
              />
            </div>
          </div>
          <div class="col-md-3 mb-4" v-if="valuesFilter.position">
            <Typography
              text="Vigencia de Matriz"
              variant="CTA"
              color="#5d5fef"
              class="border-filters-title"
            />
            <div class="pt-2 space-y-4">
              <SelectSearch
                label=""
                name="name"
                :options="typeValidities"
                :value="valuesFilter.validity"
                :required="false"
                :loading="false"
                :disabled="false"
                :placeholder="'Elige un vigencia'"
                @input="(value) => (valuesFilter.validity = value)"
              />
            </div>
          </div>
          <div class="col-md-3 mb-4" v-if="valuesFilter.position">
            <Typography
              text="Clasificación"
              variant="CTA"
              color="#5d5fef"
              class="border-filters-title"
            />
            <div class="pt-2 space-y-4">
              <SelectSearch
                label=""
                name="name"
                :options="typeClassifications"
                :value="valuesFilter.classification"
                :required="false"
                :loading="false"
                :disabled="false"
                :placeholder="'Elige un clasificación'"
                @input="(value) => (valuesFilter.classification = value)"
              />
            </div>
          </div>
          <div
            class="col-md-12 mb-5"
            v-if="isDisabled && valuesFilter.position"
          >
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
import {
  getAreas,
} from "@/services/health-tracker/diagnostic/service";
import { getPositionByArea } from "@/services/health-tracker/matrizIper/service";
import Typography from "@/components/general/Typography";
import useInputs from "@/components/general/Inputs";
const { SelectSearch, Button } = useInputs();
export default {
  components: {
    Typography,
    Button,
    SelectSearch,
  },
  props: {
    loading: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      valuesFilter: {
        area: null,
        status: null,
        classification: null,
        validity: null,
        position: null,
      },
      areas: [],
      positions: [],
      typesStatus: [
        {
          id: 1,
          name: "Área completa en registros",
        },
        {
          id: 2,
          name: "Área incompleta en registros",
        },
        {
          id: 3,
          name: "Todos los estados",
        },
      ],
      typeValidities: [
        {
          id: 1,
          name: "Al día",
        },
        {
          id: 2,
          name: "Vencida",
        },
      ],
      typeClassifications: [
        {
          id: 1,
          name: "Sin clasificación",
        },
        {
          id: 2,
          name: "Riesgo muy alto",
        },
        {
          id: 3,
          name: "Alto riesgo",
        },
        {
          id: 4,
          name: "Riesgo sustancial",
        },
        {
          id: 5,
          name: "Riesgo posible",
        },
        {
          id: 6,
          name: "Riesgo leve",
        },
      ],
      loadingArea: false,
      loadingPosition: false,
      abortController: null,
      search: "",
    };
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
        area: null,
        status: null,
        classification: null,
        validity: null,
        position: null,
      };
      me.$emit("submitFilter", null);
    },
    submitFilter() {
      const me = this;
      console.log("me.valuesFilter", me.valuesFilter);
      const searchValue = {
        ...(me.valuesFilter.area && { area: me.valuesFilter.area.id }),
        ...(me.valuesFilter.status && { status: me.valuesFilter.status.id }),
        ...(me.valuesFilter.classification && {
          classification: me.valuesFilter.classification.id,
        }),
        ...(me.valuesFilter.validity && {
          validity: me.valuesFilter.validity.id,
        }),
      };
      me.$emit("submitFilter", searchValue);
    },
    async loadAreas() {
      const me = this;
      me.areas = [];
      me.loadingArea = true;
      try {
        const { data } = await getAreas();
        me.areas = data;
      } catch (error) {
        console.log(error);
      } finally {
        me.loadingArea = false;
      }
    },
    async loadPositions() {
      const me = this;
      me.positions = [];
      me.loadingPosition = true;
      if (me.abortController) {
        me.abortController.abort(); // Cancela la petición anterior
      }

      me.abortController = new AbortController();
      const signal = me.abortController.signal;
      try {
        const { data } = await getPositionByArea(
          me.valuesFilter.area.id,
          {
            q: me.search,
          },
          signal
        );
        me.positions = data?.data;
      } catch (error) {
        console.log(error);
      } finally {
        me.loadingPosition = false;
      }
    },
    selectedArea(value) {
      const me = this;
      me.positions = [];
      me.valuesFilter.area = value;
      me.loadPositions();
    },
    searchPosition(value) {
      const me = this;
      me.search = value;
      me.loadPositions();
    },
  },
  mounted() {
    const me = this;
    me.loadAreas();
  },
};
</script>

<style lang="scss" scoped>
.filter-component {
  box-shadow: 0 0rem 0.5rem rgba(0, 0, 0, 0.175);
  border-radius: 12px;
  padding: 15px;
  .search {
    background-color: #5d5fef;
    border-color: #5d5fef;
    padding: 5px 10px;
    height: auto;
    border-radius: 8px;
    color: white;
    border: none;
  }
  .clear {
    background-color: #da1414;
    border-color: #da1414;
    padding: 5px 10px;
    height: auto;
    border-radius: 8px;
    color: white;
    border: none;
  }
}
</style>
